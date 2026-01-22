-- =====================================================
-- POLLOS EL BRUJO - COMPLETE DATABASE SCHEMA
-- =====================================================

-- Drop existing tables if we're recreating
DROP TABLE IF EXISTS items_pedido CASCADE;
DROP TABLE IF EXISTS pedidos CASCADE;
DROP TABLE IF EXISTS productos CASCADE;
DROP TABLE IF EXISTS configuracion CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- =====================================================
-- 1. PROFILES TABLE (User profiles with roles)
-- =====================================================
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    telefono TEXT NOT NULL,
    email TEXT NOT NULL,
    direccion TEXT,
    is_admin BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =====================================================
-- 2. PRODUCTOS TABLE (Products with stock quantity)
-- =====================================================
CREATE TABLE productos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre TEXT NOT NULL,
    descripcion TEXT,
    categoria TEXT NOT NULL CHECK (categoria IN ('Filet', 'Maple')), -- Filet de pollo o Maple de huevos
    variante TEXT, -- Para Maples: 'AAA', 'AA', 'A'
    precio DECIMAL(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    imagen_url TEXT,
    tooltip_info TEXT, -- Información adicional para tooltips (ej: peso, tamaño)
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =====================================================
-- 3. CONFIGURACION TABLE (Global settings)
-- =====================================================
CREATE TABLE configuracion (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clave TEXT UNIQUE NOT NULL, -- 'costo_envio', 'descuento_combo_porcentaje'
    valor TEXT NOT NULL,
    descripcion TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insert default configuration values
INSERT INTO configuracion (clave, valor, descripcion) VALUES
    ('costo_envio', '1000', 'Costo base de envío en pesos'),
    ('descuento_combo_porcentaje', '10', 'Porcentaje de descuento para combo 5kg Filet + 1 Maple');

-- =====================================================
-- 4. PEDIDOS TABLE (Orders with payment details)
-- =====================================================
CREATE TABLE pedidos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    
    -- Client data (for guests or backup)
    cliente_nombre TEXT NOT NULL,
    cliente_telefono TEXT NOT NULL,
    cliente_email TEXT,
    cliente_direccion TEXT,
    
    -- Order details
    subtotal DECIMAL(10, 2) NOT NULL,
    descuento DECIMAL(10, 2) DEFAULT 0,
    costo_envio DECIMAL(10, 2) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    
    -- Payment
    metodo_pago TEXT NOT NULL CHECK (metodo_pago IN ('mercado_pago', 'manual')),
    estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'pagado', 'cancelado', 'completado')),
    
    -- Mercado Pago specifics
    mp_preference_id TEXT,
    mp_payment_id TEXT,
    mp_status TEXT,
    webhook_data JSONB,
    
    -- WhatsApp notification
    whatsapp_enviado BOOLEAN DEFAULT false,
    whatsapp_enviado_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =====================================================
-- 5. ITEMS_PEDIDO TABLE (Order line items)
-- =====================================================
CREATE TABLE items_pedido (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pedido_id UUID REFERENCES pedidos(id) ON DELETE CASCADE NOT NULL,
    producto_id UUID REFERENCES productos(id) ON DELETE SET NULL,
    
    -- Snapshot of product at time of order
    producto_nombre TEXT NOT NULL,
    producto_precio DECIMAL(10, 2) NOT NULL,
    cantidad INTEGER NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracion ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE items_pedido ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Anyone can create profile on signup" ON profiles
    FOR INSERT WITH CHECK (true);

-- Productos policies
CREATE POLICY "Anyone can view active products" ON productos
    FOR SELECT USING (activo = true);

CREATE POLICY "Only admins can manage products" ON productos
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() AND profiles.is_admin = true
        )
    );

-- Configuracion policies
CREATE POLICY "Anyone can view configuration" ON configuracion
    FOR SELECT USING (true);

CREATE POLICY "Only admins can update configuration" ON configuracion
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() AND profiles.is_admin = true
        )
    );

-- Pedidos policies
CREATE POLICY "Users can view own orders" ON pedidos
    FOR SELECT USING (
        auth.uid() = user_id OR
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() AND profiles.is_admin = true
        )
    );

CREATE POLICY "Anyone can create orders" ON pedidos
    FOR INSERT WITH CHECK (true);

CREATE POLICY "System can update orders" ON pedidos
    FOR UPDATE USING (true); -- Webhook needs to update

-- Items_pedido policies
CREATE POLICY "Users can view items of own orders" ON items_pedido
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM pedidos 
            WHERE pedidos.id = items_pedido.pedido_id 
            AND (pedidos.user_id = auth.uid() OR
                 EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.is_admin = true))
        )
    );

CREATE POLICY "Anyone can insert order items" ON items_pedido
    FOR INSERT WITH CHECK (true);

-- =====================================================
-- INDEXES for performance
-- =====================================================
CREATE INDEX idx_productos_categoria ON productos(categoria);
CREATE INDEX idx_productos_activo ON productos(activo);
CREATE INDEX idx_pedidos_user_id ON pedidos(user_id);
CREATE INDEX idx_pedidos_estado ON pedidos(estado);
CREATE INDEX idx_pedidos_mp_payment_id ON pedidos(mp_payment_id);
CREATE INDEX idx_items_pedido_pedido_id ON items_pedido(pedido_id);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_productos_updated_at BEFORE UPDATE ON productos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_configuracion_updated_at BEFORE UPDATE ON configuracion
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pedidos_updated_at BEFORE UPDATE ON pedidos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- SEED DATA (Sample products)
-- =====================================================
INSERT INTO productos (nombre, descripcion, categoria, variante, precio, stock_quantity, tooltip_info, imagen_url) VALUES
    ('Filet de Pechuga 1kg', 'Pechuga de pollo premium sin hueso', 'Filet', NULL, 5500.00, 50, 'Peso: 1kg aproximado', NULL),
    ('Filet de Pechuga 5kg', 'Pechuga de pollo premium sin hueso - Pack mayorista', 'Filet', NULL, 26000.00, 20, 'Peso: 5kg aproximado', NULL),
    ('Maple AAA', 'Huevos categoría AAA - Extra grandes', 'Maple', 'AAA', 4200.00, 30, 'Peso promedio: 73g por huevo. Tamaño: Extra grande', NULL),
    ('Maple AA', 'Huevos categoría AA - Grandes', 'Maple', 'AA', 3800.00, 40, 'Peso promedio: 63g por huevo. Tamaño: Grande', NULL),
    ('Maple A', 'Huevos categoría A - Medianos', 'Maple', 'A', 3400.00, 50, 'Peso promedio: 53g por huevo. Tamaño: Mediano', NULL);
