-- Create productos table
CREATE TABLE IF NOT EXISTS productos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre TEXT NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    stock_boolean BOOLEAN DEFAULT true,
    imagen_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create pedidos table
CREATE TABLE IF NOT EXISTS pedidos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cliente_datos JSONB NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    metodo_pago TEXT NOT NULL, -- 'mercado_pago' or 'manual'
    pagado_boolean BOOLEAN DEFAULT false,
    whatsapp_enviado BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Basic RLS (Optional but recommended)
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-only access to products" ON productos
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert for pedidos" ON pedidos
    FOR INSERT WITH CHECK (true);
