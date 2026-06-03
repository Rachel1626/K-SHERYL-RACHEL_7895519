-- 15. Event Session Time Conflict
-- Identify overlapping sessions within the same event
-- (i.e., session start and end times that conflict).

SELECT s1.event_id,
       s1.session_id AS session_a_id, s1.title AS session_a_title,
       s1.start_time AS a_start, s1.end_time AS a_end,
       s2.session_id AS session_b_id, s2.title AS session_b_title,
       s2.start_time AS b_start, s2.end_time AS b_end
FROM Sessions s1
JOIN Sessions s2 ON s1.event_id = s2.event_id
  AND s1.session_id < s2.session_id
  AND s1.start_time < s2.end_time
  AND s2.start_time < s1.end_time
ORDER BY s1.event_id, s1.start_time;
