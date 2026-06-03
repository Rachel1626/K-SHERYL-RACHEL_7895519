-- 23. Registration Trends
-- Show a month-wise registration count trend over the past 12 months.

SELECT DATE_FORMAT(registration_date, '%Y-%m') AS month, COUNT(registration_id) AS registration_count
FROM Registrations
WHERE registration_date >= DATE_FORMAT(CURDATE() - INTERVAL 12 MONTH, '%Y-%m-01')
GROUP BY DATE_FORMAT(registration_date, '%Y-%m')
ORDER BY month;
