# Node.js Technical Interview Hands-On Lab

An ultra-lean, zero-bloat, 100% local coding workspace for Node.js & Express interview practice, organized physically by interview focus inside [`exercises/`](./exercises/).

---

## Quick Start

```bash
# 1. Navigate to lab
cd "e:\CSE\interview prep\nodejs\lab"

# 2. View all sections & available drills
node runner.js list

# 3. Practice a specific drill (e.g. Drill 01 or 27)
node runner.js 01
node runner.js 27

# 4. Run an entire section (1 = Core, 2 = Express/Auth, 3 = Systems/Scale)
node runner.js section 1
node runner.js systems

# 5. Or validate all drills simultaneously
node runner.js all

# 6. Reset starter.ts back to original template (single drill, section, or all)
node runner.js reset 02
node runner.js reset section 1
node runner.js reset all

# 7. Type-check your TypeScript (tests run via tsx, which does NOT type-check)
npm run typecheck
```

### TypeScript notes
- All drills are `.ts`. Tests run through [`tsx`](https://tsx.is) (`node --import tsx --test`), so no build step.
- `tsx` strips types without checking them: a starter can pass its tests and still have type errors. Run `npm run typecheck` to see them.
- Custom `req` fields (`req.id`, `req.user`, `req.validatedBody`, `req.startTime`) are declared in [`types/express.d.ts`](./types/express.d.ts) (Express module augmentation).

---

## How It Works

1. **Pick a Section Folder:** Open [`exercises/`](./exercises/) and pick your focus:
   - `01_core_fundamentals/` — daily runtime fundamentals, `http`, `fs/path`, streams & debugging traps
   - `02_express_auth_middleware/` — REST APIs, middleware, auth & testing
   - `03_systems_caching_scale/` — product-startup systems, concurrency, caching, resilience & scaling
2. **Open `starter.ts`:** Write your implementation from scratch following the requirements in the drill's `README.md`.
3. **Run the Test:** Run `node runner.js <drill_number>` to validate your code.
4. **Compare with Solution:** Reference `solution.ts` or the [master answer key](../nodejs-interview-answers.md).

---

## Drill Catalog (31 High-Yield Coding Drills)

### 1. Daily Node.js Core Fundamentals (9 Drills)
*Folder: [`exercises/01_core_fundamentals/`](./exercises/01_core_fundamentals/) — Revise daily for pure Node.js runtime mechanics, core `http`/`fs`/`path`/streams, and Express debugging traps.*

| # | Folder | Target Questions | Skills Tested |
| :-: | :--- | :--- | :--- |
| **01** | [`01_event_loop_order`](./exercises/01_core_fundamentals/01_event_loop_order/) | Q8 | Event Loop & Microtask Priority (`nextTick`, `Promise`, timers) |
| **02** | [`02_event_loop_starvation`](./exercises/01_core_fundamentals/02_event_loop_starvation/) | Q10 | Event loop starvation & chunking with `setImmediate` |
| **03** | [`03_custom_event_emitter`](./exercises/01_core_fundamentals/03_custom_event_emitter/) | Q17 | Custom `EventEmitter` (`on`, `emit`, `once`, `off`) |
| **04** | [`04_stream_pipeline`](./exercises/01_core_fundamentals/04_stream_pipeline/) | Q21 | Safe transform streaming using `stream.pipeline` |
| **05** | [`05_promisify_from_scratch`](./exercises/01_core_fundamentals/05_promisify_from_scratch/) | Q25, Q65 | Converting error-first callbacks to native Promises |
| **06** | [`06_fix_headers_sent`](./exercises/01_core_fundamentals/06_fix_headers_sent/) | Q31 | Debugging dual `res.json()` and `ERR_HTTP_HEADERS_SENT` |
| **07** | [`07_fix_hanging_middleware`](./exercises/01_core_fundamentals/07_fix_hanging_middleware/) | Q33 | Debugging middleware that forgot `next()` or failed on error |
| **08** | [`08_http_raw_json_server`](./exercises/01_core_fundamentals/08_http_raw_json_server/) | Q18, Q19 | Raw `node:http` JSON server, `Buffer.concat` UTF-8 reading, `413`/`400` guards |
| **09** | [`09_fs_path_safe_walk`](./exercises/01_core_fundamentals/09_fs_path_safe_walk/) | Q15, Q16 | Recursive `fs/promises` traversal and `path.resolve` traversal protection |

### 2. Express APIs, Auth & Production Middleware (13 Drills)
*Folder: [`exercises/02_express_auth_middleware/`](./exercises/02_express_auth_middleware/) — Core backend REST API modules tested in backend interviews and take-home rounds.*

| # | Folder | Target Questions | Skills Tested |
| :-: | :--- | :--- | :--- |
| **10** | [`10_route_and_params`](./exercises/02_express_auth_middleware/10_route_and_params/) | Q29, Q30 | Express route params (`:id`), query strings, and 400/404 handling |
| **11** | [`11_middleware_chain`](./exercises/02_express_auth_middleware/11_middleware_chain/) | Q33, Q34 | Request ID injection (`req.id`) & response duration tracking |
| **12** | [`12_centralized_error_handler`](./exercises/02_express_auth_middleware/12_centralized_error_handler/) | Q35, Q61 | 4-argument Express error middleware handling production edge cases |
| **13** | [`13_input_validation_zod`](./exercises/02_express_auth_middleware/13_input_validation_zod/) | Q44 | Schema-based payload validation with Zod returning 422 |
| **14** | [`14_password_hashing`](./exercises/02_express_auth_middleware/14_password_hashing/) | Q45 | Secure password hashing & salting with `bcryptjs` |
| **15** | [`15_jwt_auth_guard`](./exercises/02_express_auth_middleware/15_jwt_auth_guard/) | Q46, Q60 | JWT Bearer token authentication middleware & 401/403 status |
| **16** | [`16_rbac_middleware`](./exercises/02_express_auth_middleware/16_rbac_middleware/) | Q48 | Role-based authorization middleware guard (`requireRoles`) |
| **17** | [`17_cors_handler`](./exercises/02_express_auth_middleware/17_cors_handler/) | Q49 | Custom zero-dependency CORS header & preflight `OPTIONS` handler |
| **18** | [`18_supertest_api`](./exercises/02_express_auth_middleware/18_supertest_api/) | Q57 | Headless Express integration testing using `supertest` |
| **19** | [`19_crud_rest_api`](./exercises/02_express_auth_middleware/19_crud_rest_api/) | Q58 | Full in-memory CRUD REST API (GET, POST, PUT, DELETE) |
| **20** | [`20_request_logger`](./exercises/02_express_auth_middleware/20_request_logger/) | Q59 | Method, URL, status code, and latency logger (`res.on('finish')`) |
| **21** | [`21_app_error_hierarchy`](./exercises/02_express_auth_middleware/21_app_error_hierarchy/) | Q61 | Extensible `AppError` class hierarchy with HTTP status codes |
| **22** | [`22_async_handler_wrapper`](./exercises/02_express_auth_middleware/22_async_handler_wrapper/) | Q63 | Express 4 `asyncHandler` wrapper catching promise rejections |

### 3. Product-Startup Systems, Caching & Scale (9 Drills)
*Folder: [`exercises/03_systems_caching_scale/`](./exercises/03_systems_caching_scale/) — High-signal system building blocks focused on memory safety, concurrency, caching, resilience, and CPU offloading.*

| # | Folder | Target Questions | Skills Tested |
| :-: | :--- | :--- | :--- |
| **23** | [`23_graceful_shutdown`](./exercises/03_systems_caching_scale/23_graceful_shutdown/) | Q24 | Server connection draining on `SIGINT`/`SIGTERM` |
| **24** | [`24_in_memory_rate_limiter`](./exercises/03_systems_caching_scale/24_in_memory_rate_limiter/) | Q62 | Fixed-window IP request throttling returning 429 + `Retry-After` |
| **25** | [`25_csv_line_stream`](./exercises/03_systems_caching_scale/25_csv_line_stream/) | Q64 | Memory-safe CSV stream parser with chunk boundaries, batching & backpressure |
| **26** | [`26_in_memory_ttl_cache`](./exercises/03_systems_caching_scale/26_in_memory_ttl_cache/) | Q66 | In-memory key-value cache with automatic TTL expiration |
| **27** | [`27_async_concurrency_pool`](./exercises/03_systems_caching_scale/27_async_concurrency_pool/) | Q22, Q25 | Bounded async worker pool (`runWithConcurrency`) preserving result order |
| **28** | [`28_lru_ttl_cache`](./exercises/03_systems_caching_scale/28_lru_ttl_cache/) | Q52, Q66 | O(1) bounded-capacity LRU cache with TTL expiration |
| **29** | [`29_retry_backoff_timeout`](./exercises/03_systems_caching_scale/29_retry_backoff_timeout/) | Q27 | Exponential backoff retries + `AbortController` timeouts (`TimeoutError`) |
| **30** | [`30_idempotency_single_flight`](./exercises/03_systems_caching_scale/30_idempotency_single_flight/) | Q40, Q52 | Single-flight promise deduplication & `Idempotency-Key` middleware |
| **31** | [`31_worker_threads_offload`](./exercises/03_systems_caching_scale/31_worker_threads_offload/) | Q10, Q22 | Offloading CPU-bound calculations to `worker_threads` off the event loop |
