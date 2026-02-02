-- Seed VCs (50 active VCs who tweet frequently)
INSERT INTO vcs (name, twitter_handle, fund_name, focus_areas) VALUES
-- a16z
('Marc Andreessen', 'pmarca', 'a16z', ARRAY['enterprise', 'crypto', 'consumer']),
('Chris Dixon', 'cdixon', 'a16z crypto', ARRAY['crypto', 'web3', 'gaming']),
('Sriram Krishnan', 'sriramk', 'a16z', ARRAY['ai', 'consumer', 'social']),
('Martin Casado', 'martin_casado', 'a16z', ARRAY['enterprise', 'security', 'infrastructure']),
('Andrew Chen', 'andrewchen', 'a16z', ARRAY['consumer', 'marketplace', 'growth']),
('Connie Chan', 'conniechan', 'a16z', ARRAY['consumer', 'fintech', 'healthtech']),
('Jeff Jordan', 'jeff_jordan', 'a16z', ARRAY['marketplace', 'consumer', 'ecommerce']),
-- Sequoia
('Roelof Botha', 'roelofbotha', 'Sequoia', ARRAY['fintech', 'enterprise', 'consumer']),
('Alfred Lin', 'Alfred_Lin', 'Sequoia', ARRAY['consumer', 'enterprise', 'marketplace']),
('Shaun Maguire', 'shaunmmaguire', 'Sequoia', ARRAY['defense', 'ai', 'enterprise']),
('Jess Lee', 'jesskah', 'Sequoia', ARRAY['consumer', 'design', 'community']),
-- Benchmark
('Bill Gurley', 'bgurley', 'Benchmark', ARRAY['marketplace', 'enterprise', 'fintech']),
('Sarah Tavel', 'sarahtavel', 'Benchmark', ARRAY['consumer', 'marketplace', 'gaming']),
('Chetan Puttagunta', 'chetanp', 'Benchmark', ARRAY['devtools', 'infrastructure', 'open source']),
('Miles Grimshaw', 'milesgrimshaw', 'Benchmark', ARRAY['fintech', 'healthcare', 'enterprise']),
-- Founders Fund
('Keith Rabois', 'rabois', 'Founders Fund', ARRAY['fintech', 'real estate', 'enterprise']),
('Delian Asparouhov', 'zebulgar', 'Founders Fund', ARRAY['defense', 'hardware', 'space']),
-- Lightspeed
('Gaurav Gupta', 'gauravgupta', 'Lightspeed', ARRAY['enterprise', 'ai', 'saas']),
('Amy Wu', 'amywu', 'Lightspeed', ARRAY['gaming', 'consumer', 'web3']),
-- Accel
('Rich Wong', 'richwong', 'Accel', ARRAY['enterprise', 'security', 'infrastructure']),
('Sameer Gandhi', 'sameergan', 'Accel', ARRAY['enterprise', 'fintech', 'consumer']),
-- Greylock
('Reid Hoffman', 'raborida', 'Greylock', ARRAY['enterprise', 'ai', 'consumer']),
('Sarah Guo', 'saranormous', 'Conviction', ARRAY['ai', 'enterprise', 'infrastructure']),
-- Index Ventures
('Mike Volpi', 'mikievolpi', 'Index Ventures', ARRAY['enterprise', 'consumer', 'fintech']),
-- Insight Partners
('Jeff Horing', 'jeffhoring', 'Insight Partners', ARRAY['enterprise', 'saas', 'infrastructure']),
-- General Catalyst
('Hemant Taneja', 'htaneja', 'General Catalyst', ARRAY['healthtech', 'ai', 'climate']),
-- Kleiner Perkins
('Mamoon Hamid', 'mamikigu', 'Kleiner Perkins', ARRAY['enterprise', 'saas', 'ai']),
-- First Round
('Josh Kopelman', 'joshk', 'First Round', ARRAY['consumer', 'marketplace', 'enterprise']),
-- USV
('Fred Wilson', 'fredwilson', 'USV', ARRAY['web3', 'climate', 'fintech']),
('Albert Wenger', 'albertwenger', 'USV', ARRAY['climate', 'ai', 'web3']),
-- Tiger Global (when active)
('John Curtius', 'johncurtius', 'Tiger Global', ARRAY['fintech', 'enterprise', 'consumer']),
-- Coatue
('Dan Rose', 'danrose999', 'Coatue', ARRAY['consumer', 'enterprise', 'social']),
-- Craft Ventures
('David Sacks', 'DavidSacks', 'Craft Ventures', ARRAY['enterprise', 'saas', 'fintech']),
-- Solo Capitalist / Angels
('Elad Gil', 'elosdirge', 'Angel', ARRAY['ai', 'enterprise', 'infrastructure']),
('Balaji Srinivasan', 'balajis', 'Angel', ARRAY['crypto', 'ai', 'biotech']),
('Naval Ravikant', 'naval', 'AngelList', ARRAY['crypto', 'ai', 'philosophy']),
('Jason Calacanis', 'Jason', 'Launch', ARRAY['consumer', 'ai', 'saas']),
('Ryan Hoover', 'rrhoover', 'Weekend Fund', ARRAY['consumer', 'community', 'creator']),
('Harry Stebbings', 'HasSerter', '20VC', ARRAY['saas', 'enterprise', 'consumer']),
-- Neo & Others
('Ali Partovi', 'apartovi', 'Neo', ARRAY['ai', 'education', 'consumer']),
-- Spark Capital
('Nabeel Hyatt', 'nabeel', 'Spark Capital', ARRAY['gaming', 'consumer', 'enterprise']),
-- Felicis
('Aydin Senkut', 'asenkut', 'Felicis', ARRAY['consumer', 'enterprise', 'fintech']),
-- Initialized
('Garry Tan', 'garrytan', 'Y Combinator', ARRAY['consumer', 'ai', 'hardware']),
-- YC Partners
('Michael Seibel', 'mwseibel', 'Y Combinator', ARRAY['consumer', 'ai', 'b2b']),
('Jared Friedman', 'jaredfried', 'Y Combinator', ARRAY['devtools', 'enterprise', 'ai']),
('Diana Hu', 'dhysphere', 'Y Combinator', ARRAY['ai', 'enterprise', 'devtools']),
('Dalton Caldwell', 'daltoncreed', 'Y Combinator', ARRAY['b2b', 'ai', 'consumer']),
-- Other notable angels/VCs
('Packy McCormick', 'pacloving', 'Not Boring Capital', ARRAY['crypto', 'consumer', 'fintech']),
('Chamath Palihapitiya', 'chamath', 'Social Capital', ARRAY['climate', 'healthcare', 'fintech'])
ON CONFLICT (twitter_handle) DO NOTHING;

-- Seed space keywords
INSERT INTO space_keywords (space, keywords) VALUES
('fintech', ARRAY['payments', 'banking', 'lending', 'credit', 'debit', 'neobank', 'fintech', 'financial', 'money', 'wallet', 'remittance', 'insurance', 'insurtech', 'embedded finance', 'bnpl', 'payroll']),
('devtools', ARRAY['developer', 'devtools', 'api', 'sdk', 'infrastructure', 'database', 'cloud', 'serverless', 'developer experience', 'dx', 'open source', 'oss', 'github', 'coding', 'engineering', 'backend', 'frontend']),
('healthtech', ARRAY['health', 'healthcare', 'medical', 'biotech', 'pharma', 'telemedicine', 'digital health', 'patient', 'clinical', 'diagnosis', 'therapeutic', 'wellness', 'mental health', 'femtech', 'longevity']),
('ai', ARRAY['ai', 'artificial intelligence', 'machine learning', 'ml', 'gpt', 'llm', 'large language model', 'generative', 'neural', 'deep learning', 'nlp', 'computer vision', 'transformer', 'openai', 'anthropic', 'agents']),
('crypto', ARRAY['crypto', 'blockchain', 'web3', 'defi', 'nft', 'token', 'ethereum', 'bitcoin', 'solana', 'decentralized', 'dao', 'smart contract', 'wallet', 'staking', 'layer 2']),
('ecommerce', ARRAY['ecommerce', 'e-commerce', 'marketplace', 'retail', 'shopping', 'dtc', 'direct to consumer', 'brand', 'commerce', 'shopify', 'amazon', 'checkout', 'cart', 'fulfillment', 'logistics']),
('saas', ARRAY['saas', 'software', 'enterprise', 'b2b', 'subscription', 'arr', 'mrr', 'churn', 'seats', 'pricing', 'product-led', 'plg', 'self-serve', 'sales', 'crm', 'erp']),
('climate', ARRAY['climate', 'sustainability', 'carbon', 'green', 'renewable', 'solar', 'ev', 'electric vehicle', 'cleantech', 'energy', 'battery', 'emissions', 'net zero', 'circular economy']),
('edtech', ARRAY['edtech', 'education', 'learning', 'student', 'teacher', 'school', 'university', 'course', 'curriculum', 'tutoring', 'upskilling', 'reskilling', 'certification', 'bootcamp']),
('creator', ARRAY['creator', 'content', 'influencer', 'youtube', 'tiktok', 'instagram', 'podcast', 'newsletter', 'community', 'monetization', 'subscriber', 'audience', 'social media', 'viral'])
ON CONFLICT (space) DO UPDATE SET keywords = EXCLUDED.keywords;
