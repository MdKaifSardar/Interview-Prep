CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    created_at TEXT NOT NULL,
    title TEXT NOT NULL
);

CREATE INDEX idx_posts_cursor ON posts (created_at DESC, id DESC);

INSERT INTO posts (id, created_at, title) VALUES
(60, '2026-06-11 09:00:00', 'Newer Post'),
(52, '2026-06-10 12:00:00', 'Same Second - 52'),
(51, '2026-06-10 12:00:00', 'Same Second - 51'),
(50, '2026-06-10 12:00:00', 'Cursor Row - 50'),
(49, '2026-06-10 12:00:00', 'Same Second - 49'),
(48, '2026-06-10 12:00:00', 'Same Second - 48'),
(47, '2026-06-09 18:30:00', 'Previous Day - 47'),
(46, '2026-06-08 10:00:00', 'Older Post - 46');
