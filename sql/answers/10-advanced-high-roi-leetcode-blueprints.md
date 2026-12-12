[⬅️ Previous: 09 · Fundamental LeetCode Blueprints](09-fundamental-screening-and-warmup-blueprints.md) &nbsp;|&nbsp; [📋 Index](../sql-interview-answers.md) &nbsp;|&nbsp; ⏭️ (end)

---

## 10. Advanced High-ROI LeetCode Blueprints

These 15 problems cover the remaining complex interview patterns with **zero duplication** against Part 1.

---

### 62. 🔴 P0 [MED] [LC 550: Game Play Analysis IV](https://leetcode.com/problems/game-play-analysis-iv/)
* **Category / Pattern:** Cohort Day-1 Retention Rate (First Event Date + Date Arithmetic).
* **Problem Brief:** Calculate the fraction of players that logged in again on the exact day after their very first login date, rounded to 2 decimal places.

#### 🛠️ Production SQL Solution
```sql
WITH FirstLogins AS (
    SELECT player_id, MIN(event_date) AS first_date
    FROM Activity
    GROUP BY player_id
)
SELECT 
    ROUND(
        COUNT(a.player_id) * 1.0 / (SELECT COUNT(*) FROM FirstLogins), 
        2
    ) AS fraction
FROM FirstLogins f
JOIN Activity a 
  ON f.player_id = a.player_id 
 AND a.event_date = f.first_date + INTERVAL '1 day'; -- PostgreSQL (+ 1 for MySQL / DATE_ADD)
```
> ⚠️ **Interview Trap:** Avoid doing a direct self-join on all consecutive dates. The problem specifically asks for activity on the day after the **first login date only**.

---

### 63. 🔴 P0 [MED] [LC 1204: Last Person to Fit in the Bus](https://leetcode.com/problems/last-person-to-fit-in-the-bus/)
* **Category / Pattern:** Cumulative Window Sum with Threshold Cutoff.
* **Problem Brief:** A bus has a weight capacity of 1000 kg. Find the name of the last person who can board without exceeding 1000 kg.

#### 🛠️ Production SQL Solution
```sql
WITH BoardingQueue AS (
    SELECT 
        person_name,
        turn,
        SUM(weight) OVER (ORDER BY turn ASC) AS cumulative_weight
    FROM Queue
)
SELECT person_name
FROM BoardingQueue
WHERE cumulative_weight <= 1000
ORDER BY turn DESC
LIMIT 1;
```
> ⚠️ **Interview Trap:** Don't compute the running sum in a subquery inside `WHERE`. Window functions cannot be referenced directly in `WHERE`; use a CTE first, then filter.

---

### 64. 🔴 P0 [MED] [LC 1907: Count Salary Categories](https://leetcode.com/problems/count-salary-categories/)
* **Category / Pattern:** Preserving Zero-Count Categories using `UNION ALL`.
* **Problem Brief:** Categorize salaries into `'Low Salary'` (< 20,000), `'Average Salary'` (20,000–50,000), and `'High Salary'` (> 50,000). If no accounts fall into a category, return `0` (not missing rows).

#### 🛠️ Production SQL Solution
```sql
SELECT 'Low Salary' AS category, COUNT(*) AS accounts_count 
FROM Accounts WHERE income < 20000
UNION ALL
SELECT 'Average Salary' AS category, COUNT(*) AS accounts_count 
FROM Accounts WHERE income BETWEEN 20000 AND 50000
UNION ALL
SELECT 'High Salary' AS category, COUNT(*) AS accounts_count 
FROM Accounts WHERE income > 50000;
```
> ⚠️ **Interview Trap:** A standard `GROUP BY CASE WHEN` will **drop** categories that have 0 occurrences in the table. Using 3 independent queries unified with `UNION ALL` guarantees all three labels are returned.

---

### 65. 🔴 P0 [MED] [LC 1164: Product Price at a Given Date](https://leetcode.com/problems/product-price-at-a-given-date/)
* **Category / Pattern:** Point-in-Time State Reconstruction (Window Filter + `COALESCE` Default).
* **Problem Brief:** Find the price of all products on date `2019-08-16`. The default starting price of every product before any price change is `10`.

#### 🛠️ Production SQL Solution
```sql
WITH LatestPriceBeforeDate AS (
    SELECT 
        product_id,
        new_price,
        ROW_NUMBER() OVER (
            PARTITION BY product_id 
            ORDER BY change_date DESC
        ) AS rn
    FROM Products
    WHERE change_date <= '2019-08-16'
),
AllDistinctProducts AS (
    SELECT DISTINCT product_id FROM Products
)
SELECT 
    p.product_id,
    COALESCE(lp.new_price, 10) AS price
FROM AllDistinctProducts p
LEFT JOIN LatestPriceBeforeDate lp 
  ON p.product_id = lp.product_id AND lp.rn = 1;
```
> ⚠️ **Interview Trap:** Products whose first price change occurred *after* `2019-08-16` must still appear in the output with a price of `10`.

---

### 66. 🔴 P0 [MED] [LC 626: Exchange Seats](https://leetcode.com/problems/exchange-seats/)
* **Category / Pattern:** Parity-Based ID Swapping & Edge-Boundary Handling.
* **Problem Brief:** Swap the seat IDs of every two consecutive students. If the total number of students is odd, the last student's seat ID is not swapped.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    CASE 
        -- If odd and is the final row in the table, don't swap
        WHEN id % 2 != 0 AND id = (SELECT COUNT(*) FROM Seat) THEN id
        -- If odd, swap with the next id
        WHEN id % 2 != 0 THEN id + 1
        -- If even, swap with the previous id
        ELSE id - 1
    END AS id,
    student
FROM Seat
ORDER BY id ASC;
```

---

### 67. 🔴 P0 [MED] [LC 1934: Confirmation Rate](https://leetcode.com/problems/confirmation-rate/)
* **Category / Pattern:** Outer Join with Conditional Rate Averaging.
* **Problem Brief:** Calculate the confirmation rate of each user (number of confirmed messages divided by total requested messages), rounded to 2 decimal places. Users with no requests have a rate of `0.00`.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    s.user_id,
    ROUND(
        COALESCE(AVG(CASE WHEN c.action = 'confirmed' THEN 1.0 ELSE 0.0 END), 0),
        2
    ) AS confirmation_rate
FROM Signups s
LEFT JOIN Confirmations c ON s.user_id = c.user_id
GROUP BY s.user_id;
```

---

### 68. 🟠 P1 [MED] [LC 1174: Immediate Food Delivery II](https://leetcode.com/problems/immediate-food-delivery-ii/)
* **Category / Pattern:** Multi-Column Subquery on First-Event Dates.
* **Problem Brief:** If an order's preferred delivery date is the same as the order date, it is called *immediate*; otherwise *scheduled*. Find the percentage of immediate orders among the **first orders of all customers**, rounded to 2 decimal places.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    ROUND(
        AVG(CASE WHEN order_date = customer_pref_delivery_date THEN 100.0 ELSE 0.0 END),
        2
    ) AS immediate_percentage
FROM Delivery
WHERE (customer_id, order_date) IN (
    SELECT customer_id, MIN(order_date)
    FROM Delivery
    GROUP BY customer_id
);
```

---

### 69. 🟠 P1 [MED] [LC 602: Friend Requests II: Who Has the Most Friends](https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/)
* **Category / Pattern:** Bidirectional Undirected Graph Degree via `UNION ALL`.
* **Problem Brief:** Find the person who has the most friends and their total friend count. Relationships are bidirectional (being requester or accepter counts equally).

#### 🛠️ Production SQL Solution
```sql
WITH AllFriendships AS (
    SELECT requester_id AS id FROM RequestAccepted
    UNION ALL
    SELECT accepter_id AS id FROM RequestAccepted
)
SELECT id, COUNT(*) AS num
FROM AllFriendships
GROUP BY id
ORDER BY num DESC
LIMIT 1;
```
> ⚠️ **Interview Trap:** Must use `UNION ALL`, not `UNION`. `UNION` dedupes rows and loses accurate counts.

---

### 70. 🟠 P1 [MED] [LC 1341: Movie Rating](https://leetcode.com/problems/movie-rating/)
* **Category / Pattern:** Dual Distinct Subqueries Unified with `UNION ALL` & Lexicographical Ordering.
* **Problem Brief:** 
  1. Find the user who has rated the greatest number of movies (tie-break by user name lexicographically).
  2. Find the movie with the highest average rating in February 2020 (tie-break by movie title lexicographically).

#### 🛠️ Production SQL Solution
```sql
(
    SELECT u.name AS results
    FROM MovieRating mr
    JOIN Users u ON mr.user_id = u.user_id
    GROUP BY mr.user_id, u.name
    ORDER BY COUNT(*) DESC, u.name ASC
    LIMIT 1
)
UNION ALL
(
    SELECT m.title AS results
    FROM MovieRating mr
    JOIN Movies m ON mr.movie_id = m.movie_id
    WHERE mr.created_at >= '2020-02-01' AND mr.created_at <= '2020-02-29'
    GROUP BY mr.movie_id, m.title
    ORDER BY AVG(mr.rating) DESC, m.title ASC
    LIMIT 1
);
```

---

### 71. 🔴 P0 [EASY] [LC 1795: Rearrange Products Table](https://leetcode.com/problems/rearrange-products-table/)
* **Category / Pattern:** Unpivoting Columns into Rows via `UNION ALL`.
* **Problem Brief:** Rearrange the table so each row has `(product_id, store, price)`. If a product is not available in a store, omit that row.

#### 🛠️ Production SQL Solution
```sql
SELECT product_id, 'store1' AS store, store1 AS price FROM Products WHERE store1 IS NOT NULL
UNION ALL
SELECT product_id, 'store2' AS store, store2 AS price FROM Products WHERE store2 IS NOT NULL
UNION ALL
SELECT product_id, 'store3' AS store, store3 AS price FROM Products WHERE store3 IS NOT NULL;
```

---

### 72. 🔴 P0 [EASY] [LC 1251: Average Selling Price](https://leetcode.com/problems/average-selling-price/)
* **Category / Pattern:** Non-Equi Date-Range Join with Zero Division Protection.
* **Problem Brief:** Find the average selling price for each product (`total_price / total_units`). Products with zero units sold must report `0`.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    p.product_id,
    COALESCE(
        ROUND(SUM(p.price * u.units) * 1.0 / NULLIF(SUM(u.units), 0), 2),
        0
    ) AS average_price
FROM Prices p
LEFT JOIN UnitsSold u 
  ON p.product_id = u.product_id 
 AND u.purchase_date BETWEEN p.start_date AND p.end_date
GROUP BY p.product_id;
```
> ⚠️ **Interview Trap:** Wrap division in `NULLIF(SUM(u.units), 0)` combined with `COALESCE(..., 0)` to prevent runtime division-by-zero crashes when no units were sold.

---

### 73. 🟠 P1 [EASY] [LC 1633: Percentage of Users Attended a Contest](https://leetcode.com/problems/percentage-of-users-attended-a-contest/)
* **Category / Pattern:** Scalar Subquery Denominator inside Aggregation.
* **Problem Brief:** Find the percentage of users registered in each contest, rounded to 2 decimal places. Order by percentage DESC, contest_id ASC.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    contest_id,
    ROUND(
        COUNT(user_id) * 100.0 / (SELECT COUNT(*) FROM Users),
        2
    ) AS percentage
FROM Register
GROUP BY contest_id
ORDER BY percentage DESC, contest_id ASC;
```

---

### 74. 🟠 P1 [EASY] [LC 610: Triangle Judgement](https://leetcode.com/problems/triangle-judgement/)
* **Category / Pattern:** Geometric Inequality Predicate.
* **Problem Brief:** Report for every three line segments whether they can form a valid triangle (`x + y > z AND x + z > y AND y + z > x`).

#### 🛠️ Production SQL Solution
```sql
SELECT 
    x, y, z,
    CASE 
        WHEN x + y > z AND x + z > y AND y + z > x THEN 'Yes'
        ELSE 'No'
    END AS triangle
FROM Triangle;
```

---

### 75. 🟠 P1 [EASY] [LC 1667: Fix Names in a Table](https://leetcode.com/problems/fix-names-in-a-table/)
* **Category / Pattern:** String Capitalization & Substring Slicing.
* **Problem Brief:** Fix names so that only the first character is uppercase and the rest are lowercase. Order by `user_id`.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    user_id,
    CONCAT(
        UPPER(SUBSTRING(name, 1, 1)),
        LOWER(SUBSTRING(name, 2))
    ) AS name
FROM Users
ORDER BY user_id;
```

---

### 76. 🟠 P1 [EASY] [LC 1527: Patients With a Condition](https://leetcode.com/problems/patients-with-a-condition/)
* **Category / Pattern:** Pattern Matching with Prefix Word Boundaries.
* **Problem Brief:** Find patients who have Type I Diabetes (`DIAB1...`). Conditions is a space-separated string of condition codes.

#### 🛠️ Production SQL Solution
```sql
SELECT patient_id, patient_name, conditions
FROM Patients
WHERE conditions LIKE 'DIAB1%' 
   OR conditions LIKE '% DIAB1%';
```
> ⚠️ **Interview Trap:** Searching `LIKE '%DIAB1%'` will falsely match `SADIAB100`. Checking `LIKE 'DIAB1%'` OR `LIKE '% DIAB1%'` ensures `DIAB1` is matched only at the start of a word.

---

### 77. 🔴 P0 [MEDIUM] [LC 177: Nth Highest Salary](https://leetcode.com/problems/nth-highest-salary/)
* **Category / Pattern:** Window Ranking (`DENSE_RANK`) / Parameterized `OFFSET`.
* **Problem Brief:** Write a function/query to find the $N$-th highest distinct salary from `Employee`. Return `NULL` if fewer than $N$ distinct salaries exist.

#### 🛠️ Production SQL Solution
```sql
CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
BEGIN
  RETURN (
    SELECT DISTINCT salary
    FROM (
      SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
      FROM Employee
    ) ranked
    WHERE rnk = N
  );
END;
```
> ⚠️ **Interview Trap:** Use `DENSE_RANK()` (not `ROW_NUMBER()` or `RANK()`) so duplicate top salaries don't skip ranks, and handle `N <= 0` if using `LIMIT 1 OFFSET M`.

---

### 78. 🔴 P0 [MEDIUM] [LC 180: Consecutive Numbers](https://leetcode.com/problems/consecutive-numbers/)
* **Category / Pattern:** Sequential Offsets (`LAG` / `LEAD`).
* **Problem Brief:** Find all numbers that appear at least three times consecutively in `Logs` (ordered by `id`).

#### 🛠️ Production SQL Solution
```sql
WITH neighbors AS (
  SELECT
    num,
    LAG(num, 1) OVER (ORDER BY id) AS prev1,
    LAG(num, 2) OVER (ORDER BY id) AS prev2
  FROM Logs
)
SELECT DISTINCT num AS ConsecutiveNums
FROM neighbors
WHERE num = prev1 AND num = prev2;
```
> ⚠️ **Interview Trap:** Always use `SELECT DISTINCT` so a number appearing 4+ times consecutively isn't returned multiple times.

---

### 79. 🟠 P1 [MEDIUM] [LC 1321: Restaurant Growth](https://leetcode.com/problems/restaurant-growth/)
* **Category / Pattern:** Rolling 7-Day Window Frame (`ROWS BETWEEN 6 PRECEDING`).
* **Problem Brief:** Compute the moving sum and 7-day average (rounded to 2 decimals) of customer amounts for each `visited_on` that has at least 6 preceding days.

#### 🛠️ Production SQL Solution
```sql
WITH daily AS (
  SELECT visited_on, SUM(amount) AS day_amount
  FROM Customer
  GROUP BY visited_on
),
rolling AS (
  SELECT
    visited_on,
    SUM(day_amount) OVER (
      ORDER BY visited_on
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS amount,
    ROUND(
      AVG(day_amount) OVER (
        ORDER BY visited_on
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
      ),
      2
    ) AS average_amount,
    COUNT(*) OVER (
      ORDER BY visited_on
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS day_count
  FROM daily
)
SELECT visited_on, amount, average_amount
FROM rolling
WHERE day_count = 7
ORDER BY visited_on;
```
> ⚠️ **Interview Trap:** Aggregate to **1 row per day first** (`daily` CTE) before applying `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`, because multiple customers can visit on the same `visited_on` date!

---

### 80. 🟠 P1 [MEDIUM] [LC 585: Investments in 2016](https://leetcode.com/problems/investments-in-2016/)
* **Category / Pattern:** Dual Window Partition Counts.
* **Problem Brief:** Sum `tiv_2016` (rounded to 2 decimals) for policyholders who share the same `tiv_2015` with at least one other policyholder AND have a unique `(lat, lon)` location.

#### 🛠️ Production SQL Solution
```sql
WITH tagged AS (
  SELECT
    tiv_2016,
    COUNT(*) OVER (PARTITION BY tiv_2015) AS tiv_cnt,
    COUNT(*) OVER (PARTITION BY lat, lon) AS loc_cnt
  FROM Insurance
)
SELECT ROUND(SUM(tiv_2016), 2) AS tiv_2016
FROM tagged
WHERE tiv_cnt > 1 AND loc_cnt = 1;
```
> ⚠️ **Interview Trap:** Using two window `COUNT(*) OVER (...)` expressions avoids messy self-joins and `IN (SELECT ... GROUP BY ... HAVING ...)` subqueries, scanning `Insurance` cleanly in a single pass.

---

### 81. 🟠 P1 [MED] [LC 1270: All People Report to the Given Manager](https://leetcode.com/problems/all-people-report-to-the-given-manager/)
* **Category / Pattern:** Hierarchy Traversal (`WITH RECURSIVE` / Multi-Hop Self-Join).
* **Problem Brief:** Find the `employee_id` of all employees who directly or indirectly report to the head of the company (`employee_id = 1`, max depth 3), excluding employee `1`.

#### 🛠️ Production SQL Solution
```sql
WITH RECURSIVE org AS (
  SELECT employee_id, 1 AS depth
  FROM Employees
  WHERE manager_id = 1 AND employee_id != 1
  UNION ALL
  SELECT e.employee_id, o.depth + 1
  FROM Employees e
  JOIN org o
    ON e.manager_id = o.employee_id
  WHERE o.depth < 3
)
SELECT employee_id
FROM org;
```
> ⚠️ **Interview Trap:** Exclude `employee_id = 1` in the anchor (`employee_id != 1`) because the CEO's `manager_id` is `1` itself — without that guard, a recursive CTE loops infinitely!

---

### 82. 🔴 P0 [MED] [LC 178: Rank Scores](https://leetcode.com/problems/rank-scores/)
* **Category / Pattern:** Dense Window Ranking (`DENSE_RANK`).
* **Problem Brief:** Rank `Scores` from highest to lowest. Tied scores get the same rank, and the next rank after a tie must not skip numbers.

#### 🛠️ Production SQL Solution
```sql
SELECT
  score,
  DENSE_RANK() OVER (ORDER BY score DESC) AS rank
FROM Scores
ORDER BY score DESC;
```
> ⚠️ **Interview Trap:** Use `DENSE_RANK()` instead of `RANK()` (which leaves gaps like `1, 1, 3`) or `ROW_NUMBER()` (which breaks ties arbitrarily).

---

### 83. 🔴 P0 [HARD] [LC 185: Department Top Three Salaries](https://leetcode.com/problems/department-top-three-salaries/)
* **Category / Pattern:** Top-N per Group with Ties (`DENSE_RANK() OVER (PARTITION BY ...)`).
* **Problem Brief:** Find employees who earn one of the top three unique salaries in each department.

#### 🛠️ Production SQL Solution
```sql
WITH ranked AS (
  SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary AS Salary,
    DENSE_RANK() OVER (
      PARTITION BY e.departmentId
      ORDER BY e.salary DESC
    ) AS rnk
  FROM Employee e
  JOIN Department d
    ON e.departmentId = d.id
)
SELECT Department, Employee, Salary
FROM ranked
WHERE rnk <= 3;
```
> ⚠️ **Interview Trap:** "Top 3 *unique* salaries" requires `DENSE_RANK()`, not `ROW_NUMBER()` — if two people tie for #1 salary, both are rank `1` and the next salary is rank `2`.

---

### 84. 🟠 P1 [MED] [LC 534: Game Play Analysis III](https://leetcode.com/problems/game-play-analysis-iii/)
* **Category / Pattern:** Partitioned Running Cumulative Sum (`SUM() OVER`).
* **Problem Brief:** For each `(player_id, event_date)`, report the total number of games played by that player up to and including `event_date`.

#### 🛠️ Production SQL Solution
```sql
SELECT
  player_id,
  event_date,
  SUM(games_played) OVER (
    PARTITION BY player_id
    ORDER BY event_date
  ) AS games_played_so_far
FROM Activity;
```
> ⚠️ **Interview Trap:** Always include `PARTITION BY player_id` alongside `ORDER BY event_date` so each player's running total stays isolated.

---

### 85. 🔴 P0 [MED] [LC 1193: Monthly Transactions I](https://leetcode.com/problems/monthly-transactions-i/)
* **Category / Pattern:** Conditional Aggregation by Month & Country.
* **Problem Brief:** For each `month` (`YYYY-MM`) and `country`, report total transactions, approved count, total amount, and approved total amount.

#### 🛠️ Production SQL Solution
```sql
SELECT
  TO_CHAR(trans_date, 'YYYY-MM') AS month,
  country,
  COUNT(*) AS trans_count,
  SUM(CASE WHEN state = 'approved' THEN 1 ELSE 0 END) AS approved_count,
  SUM(amount) AS trans_total_amount,
  SUM(CASE WHEN state = 'approved' THEN amount ELSE 0 END) AS approved_total_amount
FROM Transactions
GROUP BY TO_CHAR(trans_date, 'YYYY-MM'), country;
```
> ⚠️ **Interview Trap:** Put `ELSE 0` in the `SUM(CASE ...)` expressions so months with zero approved transactions return `0` instead of `NULL` *(and in MySQL use `DATE_FORMAT(trans_date, '%Y-%m')`)*.

---

### 86. 🟠 P1 [MED] [LC 1285: Find the Start and End Number of Continuous Ranges](https://leetcode.com/problems/find-the-start-and-end-number-of-continuous-ranges/)
* **Category / Pattern:** Gaps & Islands (`log_id - ROW_NUMBER()`).
* **Problem Brief:** Given sorted unique `Logs(log_id)`, find the `start_id` and `end_id` of each continuous range of IDs.

#### 🛠️ Production SQL Solution
```sql
WITH grouped AS (
  SELECT
    log_id,
    log_id - ROW_NUMBER() OVER (ORDER BY log_id) AS grp
  FROM Logs
)
SELECT
  MIN(log_id) AS start_id,
  MAX(log_id) AS end_id
FROM grouped
GROUP BY grp
ORDER BY start_id;
```
> ⚠️ **Interview Trap:** In any contiguous sequence (`7, 8, 9` with row numbers `1, 2, 3`), `log_id - row_num` stays constant (`6, 6, 6`), grouping each island cleanly for `MIN()`/`MAX()`.

---

### 87. 🟠 P1 [MED] [LC 1454: Active Users](https://leetcode.com/problems/active-users/)
* **Category / Pattern:** Date Gaps & Islands (`login_date - ROW_NUMBER()`).
* **Problem Brief:** Find `id` and `name` of "active users" who logged in for **5 or more consecutive days**. Order by `id`.

#### 🛠️ Production SQL Solution
```sql
WITH distinct_logins AS (
  SELECT DISTINCT id, login_date
  FROM Logins
),
grouped AS (
  SELECT
    id,
    login_date,
    login_date - (ROW_NUMBER() OVER (PARTITION BY id ORDER BY login_date))::int AS grp
  FROM distinct_logins
)
SELECT DISTINCT
  a.id,
  a.name
FROM grouped g
JOIN Accounts a
  ON g.id = a.id
GROUP BY a.id, a.name, g.grp
HAVING COUNT(*) >= 5
ORDER BY a.id;
```
> ⚠️ **Interview Trap:** Users can log in **multiple times on the same day**! Always `SELECT DISTINCT id, login_date` *before* computing `ROW_NUMBER()`, otherwise same-day duplicates shift `ROW_NUMBER()` and break consecutive-day detection. *(In MySQL use `DATE_SUB(login_date, INTERVAL ROW_NUMBER() OVER (...) DAY)`.)*

---

---

[⬅️ Previous: 09 · Fundamental LeetCode Blueprints](09-fundamental-screening-and-warmup-blueprints.md) &nbsp;|&nbsp; [📋 Index](../sql-interview-answers.md) &nbsp;|&nbsp; ⏭️ (end)
