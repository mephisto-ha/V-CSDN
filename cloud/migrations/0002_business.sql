CREATE TABLE subscriptions (
 target TEXT PRIMARY KEY, until_ms INTEGER NOT NULL, changed INTEGER NOT NULL
);
CREATE TABLE orders (
 id TEXT PRIMARY KEY, buyer TEXT NOT NULL, target TEXT NOT NULL, label TEXT NOT NULL,
 cents INTEGER NOT NULL, created INTEGER NOT NULL, state TEXT NOT NULL CHECK(state IN ('pending','posted','rejected','cancelled')),
 ref TEXT UNIQUE, reviewed INTEGER, reviewer TEXT
);
CREATE INDEX orders_buyer ON orders(buyer,created);
CREATE UNIQUE INDEX pending_target ON orders(target) WHERE state='pending';
CREATE TABLE vouchers (
 digest TEXT PRIMARY KEY, id TEXT NOT NULL UNIQUE, kind TEXT NOT NULL, issued INTEGER NOT NULL,
 expires INTEGER NOT NULL, issuer TEXT NOT NULL, used INTEGER, target TEXT, actor TEXT, revoked INTEGER
);
CREATE INDEX voucher_date ON vouchers(issued);
CREATE VIEW billspaces AS SELECT id AS sid, CASE WHEN kind='org' THEN 'org:'||org_id ELSE 'user:'||owner_id END AS target FROM spaces WHERE kind IN ('private','org');
CREATE TRIGGER check_quota BEFORE INSERT ON docs WHEN NEW.space_id <> 'public' BEGIN
 SELECT RAISE(ABORT,'vc_quota') WHERE (
   SELECT COUNT(*) FROM docs d JOIN billspaces b ON b.sid=d.space_id WHERE d.deleted IS NULL AND b.target=(SELECT target FROM billspaces WHERE sid=NEW.space_id)
 ) >= (
   SELECT CASE WHEN b.target LIKE 'org:%' THEN CASE WHEN s.until_ms>unixepoch()*1000 THEN 10000 ELSE 300 END
   ELSE CASE WHEN s.until_ms>unixepoch()*1000 THEN 3000 ELSE 100 END END
   FROM billspaces b LEFT JOIN subscriptions s ON s.target=b.target WHERE b.sid=NEW.space_id
 );
END;
CREATE TABLE graph_terms(
 doc TEXT NOT NULL REFERENCES docs(id) ON DELETE CASCADE, term TEXT NOT NULL, kind TEXT NOT NULL,
 PRIMARY KEY(doc,kind,term)
);
CREATE INDEX graph_lookup ON graph_terms(term,kind);
CREATE INDEX doc_author ON docs(author_id,deleted);
CREATE INDEX live_versions ON versions(doc_id,state);
CREATE UNIQUE INDEX first_admin ON users(role) WHERE role='admin';
