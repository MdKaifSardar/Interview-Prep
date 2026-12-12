[⬅️ Previous: 08 · Set Operations & Query Optimization](08-set-operations-and-query-optimization.md) &nbsp;|&nbsp; [📋 Index](../sql-interview-answers.md) &nbsp;|&nbsp; [Next: 10 · Advanced LeetCode Blueprints ➡️](10-advanced-high-roi-leetcode-blueprints.md)

---

## 9. Fundamental Screening & Warm-Up Blueprints

### 21 Fundamental Screening & Warm-Up Blueprints (#41–#61)

These 21 high-frequency problems cover the basic screening queries asked in technical phone screens and early coding rounds (basic outer joins with NULLs, 3VL filters, date comparisons, relational division, cross-join matrix grids, string aggregation, conditional pivoting, and DML deletions).

---

### 41. 🔴 P0 [EASY] [LC 175: Combine Two Tables](https://leetcode.com/problems/combine-two-tables/)
* **Category / Pattern:** Baseline Outer Join (`LEFT JOIN` with NULL preservation).
* **Problem Brief:** Report `firstName`, `lastName`, `city`, and `state` for each person in `Person`. If the address of a `personId` is not in `Address`, report `null`.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    p.firstName, 
    p.lastName, 
    a.city, 
    a.state
FROM Person p
LEFT JOIN Address a ON p.personId = a.personId;
```
> ⚠️ **Interview Trap:** Using `INNER JOIN` silently eliminates individuals without an address record. Whenever a problem states *"if missing, report null"*, an outer join is mandatory.

---

### 42. 🔴 P0 [EASY] [LC 584: Find Customer Referee](https://leetcode.com/problems/find-customer-referee/)
* **Category / Pattern:** Three-Valued Logic & NULL Inequality Filtering.
* **Problem Brief:** Find names of customers who are **not** referred by the customer with `id = 2`.

#### 🛠️ Production SQL Solution
```sql
SELECT name
FROM Customer
WHERE referee_id != 2 OR referee_id IS NULL;
```
> ⚠️ **Interview Trap:** The #1 most failed easy question on LeetCode. Writing `WHERE referee_id != 2` drops customers where `referee_id IS NULL` because `NULL != 2` evaluates to `UNKNOWN` in SQL 3VL! You must explicitly add `OR referee_id IS NULL` (or `WHERE COALESCE(referee_id, 0) != 2`).

---

### 43. 🔴 P0 [EASY] [LC 197: Rising Temperature](https://leetcode.com/problems/rising-temperature/)
* **Category / Pattern:** Temporal Self-Join / Date Arithmetic.
* **Problem Brief:** Find all dates' `id` with higher temperatures compared to their previous dates (yesterday).

#### 🛠️ Production SQL Solution
```sql
SELECT w1.id
FROM Weather w1
JOIN Weather w2 
  ON DATEDIFF(w1.recordDate, w2.recordDate) = 1 -- MySQL (or: w1.recordDate = w2.recordDate + INTERVAL '1 day' in Postgres)
WHERE w1.temperature > w2.temperature;
```
> ⚠️ **Interview Trap:** Never assume IDs are consecutive (`w1.id = w2.id + 1`) or that calendar dates have no gaps! Always join using explicit date arithmetic functions (`DATEDIFF` or interval math).

---

### 44. 🔴 P0 [MED] [LC 570: Managers with at Least 5 Direct Reports](https://leetcode.com/problems/managers-with-at-least-5-direct-reports/)
* **Category / Pattern:** Group Aggregation with Self-Joined `HAVING` Filter.
* **Problem Brief:** Find the names of managers who have at least five direct reports.

#### 🛠️ Production SQL Solution
```sql
SELECT m.name
FROM Employee e
JOIN Employee m ON e.managerId = m.id
GROUP BY m.id, m.name
HAVING COUNT(*) >= 5;
```
> ⚠️ **Interview Trap:** Always include `m.id` in `GROUP BY m.id, m.name`. Grouping strictly by `name` incorrectly merges two distinct managers who share the same name.

---

### 45. 🔴 P0 [EASY] [LC 1280: Students and Examinations](https://leetcode.com/problems/students-and-examinations/)
* **Category / Pattern:** Cartesian Grid Matrix (`CROSS JOIN` + `LEFT JOIN`).
* **Problem Brief:** Find the number of times each student attended each exam, even if they attended 0 times. Order by `student_id, subject_name`.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    s.student_id,
    s.student_name,
    sub.subject_name,
    COUNT(e.student_id) AS attended_exams
FROM Students s
CROSS JOIN Subjects sub
LEFT JOIN Examinations e 
  ON s.student_id = e.student_id 
 AND sub.subject_name = e.subject_name
GROUP BY s.student_id, s.student_name, sub.subject_name
ORDER BY s.student_id, sub.subject_name;
```
> ⚠️ **Interview Trap:** You must generate the full combinations matrix first using `CROSS JOIN`. Using `COUNT(*)` instead of `COUNT(e.student_id)` on the outer join will mistakenly report `1` for subjects with 0 attendances!

---

### 46. 🔴 P0 [EASY] [LC 577: Employee Bonus](https://leetcode.com/problems/employee-bonus/)
* **Category / Pattern:** Left Join with Nullable Threshold Filter.
* **Problem Brief:** Report the name and bonus amount of each employee with a bonus less than 1000 or no bonus at all.

#### 🛠️ Production SQL Solution
```sql
SELECT e.name, b.bonus
FROM Employee e
LEFT JOIN Bonus b ON e.empId = b.empId
WHERE b.bonus < 1000 OR b.bonus IS NULL;
```
> ⚠️ **Interview Trap:** Employees with no bonus have `b.bonus = NULL`. Because `NULL < 1000` evaluates to `UNKNOWN`, they are omitted unless `OR b.bonus IS NULL` is explicitly added.

---

### 47. 🔴 P0 [MED] [LC 1045: Customers Who Bought All Products](https://leetcode.com/problems/customers-who-bought-all-products/)
* **Category / Pattern:** Relational Division (Universal Quantification).
* **Problem Brief:** Report customer IDs that bought all products listed in the `Product` table.

#### 🛠️ Production SQL Solution
```sql
SELECT customer_id
FROM Customer
GROUP BY customer_id
HAVING COUNT(DISTINCT product_key) = (SELECT COUNT(*) FROM Product);
```
> ⚠️ **Interview Trap:** Must use `COUNT(DISTINCT product_key)`, because a customer could buy the same product multiple times without having bought all available products.

---

### 48. 🟠 P1 [EASY] [LC 1141: User Activity for the Past 30 Days I](https://leetcode.com/problems/user-activity-for-the-past-30-days-i/)
* **Category / Pattern:** Daily Active Users (DAU) & Interval Windowing.
* **Problem Brief:** Find the daily active user count for the 30-day period ending `2019-07-27` inclusively.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    activity_date AS day,
    COUNT(DISTINCT user_id) AS active_users
FROM Activity
WHERE activity_date BETWEEN '2019-06-28' AND '2019-07-27'
GROUP BY activity_date;
```
> ⚠️ **Interview Trap:** A 30-day inclusive period ending on `2019-07-27` starts on `2019-06-28` (27 days in July + 3 days in June = 30 days). Always use `COUNT(DISTINCT user_id)` since a user can log multiple activities per day.

---

### 49. 🟠 P1 [EASY] [LC 1211: Queries Quality and Percentage](https://leetcode.com/problems/queries-quality-and-percentage/)
* **Category / Pattern:** Conditional Percentage Aggregation & Float Casting.
* **Problem Brief:** Find `quality` (average of `rating / position`) and `poor_query_percentage` (percentage of queries with rating < 3), both rounded to 2 decimal places.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    query_name,
    ROUND(AVG(rating * 1.0 / position), 2) AS quality,
    ROUND(AVG(CASE WHEN rating < 3 THEN 1.0 ELSE 0.0 END) * 100, 2) AS poor_query_percentage
FROM Queries
WHERE query_name IS NOT NULL
GROUP BY query_name;
```
> ⚠️ **Interview Trap:** Multiply by `1.0` to force floating-point division; otherwise engines like PostgreSQL perform integer truncation and return `0`.

---

### 50. 🟠 P1 [EASY] [LC 1484: Group Sold Products By The Date](https://leetcode.com/problems/group-sold-products-by-the-date/)
* **Category / Pattern:** String Aggregation (`GROUP_CONCAT` / `STRING_AGG`).
* **Problem Brief:** For each date, find the number of different products sold and their names, ordered lexicographically and comma-separated.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    sell_date,
    COUNT(DISTINCT product) AS num_sold,
    -- MySQL / SQLite:
    GROUP_CONCAT(DISTINCT product ORDER BY product ASC SEPARATOR ',') AS products
    -- PostgreSQL: STRING_AGG(DISTINCT product, ',' ORDER BY product ASC) AS products
FROM Activities
GROUP BY sell_date
ORDER BY sell_date ASC;
```
> ⚠️ **Interview Trap:** Ensure the string aggregation function includes `DISTINCT` and is sorted `ORDER BY product ASC`.

---

### 51. 🟠 P1 [EASY] [LC 1731: The Number of Employees Which Report to Each Employee](https://leetcode.com/problems/the-number-of-employees-which-report-to-each-employee/)
* **Category / Pattern:** Self-Join Manager Statistics with Rounding.
* **Problem Brief:** For all managers who have at least 1 direct report, report `employee_id`, `name`, `reports_count`, and `average_age` rounded to the nearest integer.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    m.employee_id,
    m.name,
    COUNT(e.employee_id) AS reports_count,
    ROUND(AVG(e.age)) AS average_age
FROM Employees m
JOIN Employees e ON m.employee_id = e.reports_to
GROUP BY m.employee_id, m.name
ORDER BY m.employee_id ASC;
```

---

### 52. 🟠 P1 [EASY] [LC 1789: Primary Department for Each Employee](https://leetcode.com/problems/primary-department-for-each-employee/)
* **Category / Pattern:** Dual Categorical Inclusion via Subquery / `OR`.
* **Problem Brief:** Report each employee's primary department. If an employee belongs to only 1 department, report that department even if `primary_flag != 'Y'`.

#### 🛠️ Production SQL Solution
```sql
SELECT employee_id, department_id
FROM Employee
WHERE primary_flag = 'Y'
   OR employee_id IN (
       SELECT employee_id
       FROM Employee
       GROUP BY employee_id
       HAVING COUNT(*) = 1
   );
```
> ⚠️ **Interview Trap:** Single-department employees often have `primary_flag = 'N'`. Using `OR employee_id IN (single department employees)` ensures they are not omitted.

---

### 53. 🟠 P1 [EASY] [LC 619: Biggest Single Number](https://leetcode.com/problems/biggest-single-number/)
* **Category / Pattern:** Subquery Filter with Scalar NULL Guarantee.
* **Problem Brief:** Find the largest single number (a number that appeared only once). If no single number exists, return `null`.

#### 🛠️ Production SQL Solution
```sql
SELECT MAX(num) AS num
FROM (
    SELECT num
    FROM MyNumbers
    GROUP BY num
    HAVING COUNT(*) = 1
) AS UniqueNumbers;
```
> ⚠️ **Interview Trap:** Writing `SELECT num ... HAVING COUNT(*) = 1 ORDER BY num DESC LIMIT 1` returns an empty set (0 rows) instead of `null` when no single numbers exist! Wrapping in `SELECT MAX(...)` guarantees a scalar result that converts an empty set to `null`.

---

### 54. 🟠 P1 [EASY] [LC 196: Delete Duplicate Emails](https://leetcode.com/problems/delete-duplicate-emails/)
* **Category / Pattern:** DML Deletion with Self-Join.
* **Problem Brief:** Delete all duplicate emails from `Person`, keeping only the unique email with the smallest `id`.

#### 🛠️ Production SQL Solution
```sql
DELETE p1 
FROM Person p1, Person p2
WHERE p1.email = p2.email 
  AND p1.id > p2.id;
```
> ⚠️ **Interview Trap:** This is a live DML `DELETE` question. Joining `Person` to itself and deleting records where `p1.id > p2.id` removes all duplicate occurrences while keeping the record with the minimum ID.

---

### 55. 🟠 P1 [EASY] [LC 1661: Average Time of Process per Machine](https://leetcode.com/problems/average-time-of-process-per-machine/)
* **Category / Pattern:** Self-Join Process Duration Matching.
* **Problem Brief:** Calculate the average time each machine takes to complete a process (`end - start`), rounded to 3 decimal places.

#### 🛠️ Production SQL Solution
```sql
SELECT 
    a1.machine_id,
    ROUND(AVG(a2.timestamp - a1.timestamp), 3) AS processing_time
FROM Activity a1
JOIN Activity a2 
  ON a1.machine_id = a2.machine_id 
 AND a1.process_id = a2.process_id
 AND a1.activity_type = 'start' 
 AND a2.activity_type = 'end'
GROUP BY a1.machine_id;
```
> ⚠️ **Interview Trap:** Join on both `machine_id` AND `process_id` with `a1.activity_type = 'start'` and `a2.activity_type = 'end'` to cleanly align start and end events before aggregating.

---

### 56. 🔴 P0 [EASY] [LC 181: Employees Earning More Than Their Managers](https://leetcode.com/problems/employees-earning-more-than-their-managers/)
* **Category / Pattern:** Self-Join Comparison.
* **Problem Brief:** Find the names of employees who earn more than their direct manager.

#### 🛠️ Production SQL Solution
```sql
SELECT e.name AS Employee
FROM Employee e
JOIN Employee m
  ON e.managerId = m.id
WHERE e.salary > m.salary;
```
> ⚠️ **Interview Trap:** Employees with `managerId IS NULL` (the CEO) are naturally excluded by the `INNER JOIN`, which is what we want here.

---

### 57. 🔴 P0 [EASY] [LC 183: Customers Who Never Order](https://leetcode.com/problems/customers-who-never-order/)
* **Category / Pattern:** Anti-Join (`LEFT JOIN` + `IS NULL` / `NOT EXISTS`).
* **Problem Brief:** Find all customers who have never placed an order.

#### 🛠️ Production SQL Solution
```sql
SELECT c.name AS Customers
FROM Customers c
LEFT JOIN Orders o
  ON c.id = o.customerId
WHERE o.id IS NULL;
```
> ⚠️ **Interview Trap:** Avoid `WHERE c.id NOT IN (SELECT customerId FROM Orders)` unless you guard against `NULL` — if `Orders.customerId` contains even one `NULL`, `NOT IN` returns **0 rows** due to 3VL!

---

### 58. 🔴 P0 [MEDIUM] [LC 176: Second Highest Salary](https://leetcode.com/problems/second-highest-salary/)
* **Category / Pattern:** Distinct Ranking & `NULL` Fallback.
* **Problem Brief:** Return the second highest distinct salary from `Employee`. If there is no second highest salary, return `NULL`.

#### 🛠️ Production SQL Solution
```sql
SELECT MAX(salary) AS SecondHighestSalary
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);
```
> ⚠️ **Interview Trap:** A bare `SELECT DISTINCT salary ... LIMIT 1 OFFSET 1` returns **0 rows** (empty set) instead of `NULL` when only 1 distinct salary exists! Using `MAX()` (or wrapping the `LIMIT 1 OFFSET 1` in an outer `SELECT (...) AS SecondHighestSalary`) guarantees `NULL` is returned.

---

### 59. 🔴 P0 [EASY] [LC 182: Duplicate Emails](https://leetcode.com/problems/duplicate-emails/)
* **Category / Pattern:** Duplicate Detection (`GROUP BY` + `HAVING`).
* **Problem Brief:** Report all duplicate email addresses in the `Person` table (case-insensitive / non-null emails).

#### 🛠️ Production SQL Solution
```sql
SELECT email AS Email
FROM Person
GROUP BY email
HAVING COUNT(*) > 1;
```
> ⚠️ **Interview Trap:** Remember SQL execution order — `WHERE COUNT(*) > 1` fails because aggregates only exist after `GROUP BY`, so the filter must go in `HAVING`.

---

### 60. 🔴 P0 [EASY] [LC 1075: Project Employees I](https://leetcode.com/problems/project-employees-i/)
* **Category / Pattern:** Join + Group Aggregation (`AVG` + `ROUND`).
* **Problem Brief:** Report the average experience years of all employees for each `project_id`, rounded to 2 decimal places.

#### 🛠️ Production SQL Solution
```sql
SELECT
    p.project_id,
    ROUND(AVG(e.experience_years), 2) AS average_years
FROM Project p
JOIN Employee e
  ON p.employee_id = e.employee_id
GROUP BY p.project_id;
```
> ⚠️ **Interview Trap:** In PostgreSQL, `ROUND(double precision, integer)` can error if `AVG` returns float — cast with `ROUND(AVG(e.experience_years)::numeric, 2)` when needed.

---

### 61. 🟠 P1 [EASY] [LC 1179: Reformat Department Table](https://leetcode.com/problems/reformat-department-table/)
* **Category / Pattern:** Conditional Aggregation Pivoting (`CASE WHEN`).
* **Problem Brief:** Reformat `Department(id, revenue, month)` so each `id` has 12 monthly columns (`Jan_Revenue` through `Dec_Revenue`), with `NULL` for missing months.

#### 🛠️ Production SQL Solution
```sql
SELECT
    id,
    MAX(CASE WHEN month = 'Jan' THEN revenue END) AS Jan_Revenue,
    MAX(CASE WHEN month = 'Feb' THEN revenue END) AS Feb_Revenue,
    MAX(CASE WHEN month = 'Mar' THEN revenue END) AS Mar_Revenue,
    MAX(CASE WHEN month = 'Apr' THEN revenue END) AS Apr_Revenue,
    MAX(CASE WHEN month = 'May' THEN revenue END) AS May_Revenue,
    MAX(CASE WHEN month = 'Jun' THEN revenue END) AS Jun_Revenue,
    MAX(CASE WHEN month = 'Jul' THEN revenue END) AS Jul_Revenue,
    MAX(CASE WHEN month = 'Aug' THEN revenue END) AS Aug_Revenue,
    MAX(CASE WHEN month = 'Sep' THEN revenue END) AS Sep_Revenue,
    MAX(CASE WHEN month = 'Oct' THEN revenue END) AS Oct_Revenue,
    MAX(CASE WHEN month = 'Nov' THEN revenue END) AS Nov_Revenue,
    MAX(CASE WHEN month = 'Dec' THEN revenue END) AS Dec_Revenue
FROM Department
GROUP BY id;
```
> ⚠️ **Interview Trap:** `MAX()` (or `SUM()`) collapses the 12 rows per `id` into 1 row while preserving `NULL` when a month is absent (because `CASE` without `ELSE` defaults to `NULL`).

---

## 🎯 1-Page Summary Cheat Sheet for Tech Rounds

| Pattern Family | Primary Trigger Words in Problem | LeetCode Archetypes | Core Syntax / Trap Solution |
| :--- | :--- | :--- | :--- |
| **Top-N per Group** | *"Top 3 earners per dept"*, *"Nth highest"* | [LC 185](https://leetcode.com/problems/department-top-three-salaries/), [LC 177](https://leetcode.com/problems/nth-highest-salary/) | `DENSE_RANK() OVER (PARTITION BY ... ORDER BY ... DESC)` |
| **Running Threshold** | *"Last person before capacity exceeds"*, *"Running sum"* | [LC 1204](https://leetcode.com/problems/last-person-to-fit-in-the-bus/), [LC 534](https://leetcode.com/problems/game-play-analysis-iii/) | `SUM(x) OVER (ORDER BY ...) <= cap ORDER BY desc LIMIT 1` |
| **Cohort Retention** | *"Active next day"*, *"Retention on day 1"* | [LC 550](https://leetcode.com/problems/game-play-analysis-iv/) | `MIN(event_date)` + Join on `date = first_date + INTERVAL '1 day'` |
| **Guaranteed Labels** | *"Return 0 if category has no accounts"* | [LC 1907](https://leetcode.com/problems/count-salary-categories/) | `UNION ALL` across predefined category queries |
| **Time-Slice State** | *"Price on a specific past date"* | [LC 1164](https://leetcode.com/problems/product-price-at-a-given-date/) | `ROW_NUMBER() ... ORDER BY date DESC` + `COALESCE(price, default)` |
| **Relational Division** | *"Customers who bought ALL products"* | [LC 1045](https://leetcode.com/problems/customers-who-bought-all-products/) | `HAVING COUNT(DISTINCT key) = (SELECT COUNT(*) FROM Catalog)` |
| **3VL NULL In WHERE** | *"Entities not belonging to X (include NULLs)"* | [LC 584](https://leetcode.com/problems/find-customer-referee/) | `WHERE col != 2 OR col IS NULL` |
| **Combinations Grid** | *"All students and all subjects, even with 0 exams"* | [LC 1280](https://leetcode.com/problems/students-and-examinations/) | `TableA CROSS JOIN TableB LEFT JOIN LogTable` |
| **String Aggregation** | *"List products sold comma-separated"* | [LC 1484](https://leetcode.com/problems/group-sold-products-by-the-date/) | `GROUP_CONCAT(DISTINCT item ORDER BY item)` |
| **In-Place DML Join** | *"Delete duplicates keeping smallest id"* | [LC 196](https://leetcode.com/problems/delete-duplicate-emails/) | `DELETE p1 FROM Person p1, Person p2 WHERE p1.id > p2.id` |
| **Unpivoting** | *"Convert store columns into rows"* | [LC 1795](https://leetcode.com/problems/rearrange-products-table/) | `SELECT id, 's1', s1 FROM T WHERE s1 IS NOT NULL UNION ALL ...` |
| **Bidirectional Network** | *"Who has most friends (requester or accepter)"* | [LC 602](https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/) | `UNION ALL` requester + accepter IDs then `GROUP BY id` |

---

---

[⬅️ Previous: 08 · Set Operations & Query Optimization](08-set-operations-and-query-optimization.md) &nbsp;|&nbsp; [📋 Index](../sql-interview-answers.md) &nbsp;|&nbsp; [Next: 10 · Advanced LeetCode Blueprints ➡️](10-advanced-high-roi-leetcode-blueprints.md)
