-- 3. Inactive Users
-- Retrieve users who have not registered for any events in the last 90 days.

SELECT u.*
FROM Users u
LEFT JOIN Registrations r ON u.user_id = r.user_id
  AND r.registration_date >= CURDATE() - INTERVAL 90 DAY
GROUP BY u.user_id
HAVING COUNT(r.registration_id) = 0;
