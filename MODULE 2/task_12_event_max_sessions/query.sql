-- 12. Event with Maximum Sessions
-- List the event(s) with the highest number of sessions.
-- MySQL 5.5 compatible (no CTEs)

SELECT e.event_id, e.title, COUNT(s.session_id) AS session_count
FROM Events e
LEFT JOIN Sessions s ON e.event_id = s.event_id
GROUP BY e.event_id, e.title
HAVING COUNT(s.session_id) = (
  SELECT COUNT(s2.session_id)
  FROM Events e2
  LEFT JOIN Sessions s2 ON e2.event_id = s2.event_id
  GROUP BY e2.event_id
  ORDER BY COUNT(s2.session_id) DESC
  LIMIT 1
);
