# Changelog

## [0.16.0] - 2026-11-30

- Rename `ZeroExclude` to `ZeroExcludeColumns` in model attributes and imports
  before regenerating contracts or syncing the publication. The old name no longer excludes columns.
- Live queries no longer require `#[ZeroPublic]` or a permission binding. Remove
  the attribute. Binding a model in `permissions.resources` still requires policy
  coverage on every live read of that model, including through relationships.
- Zero mutation inputs now honor Eloquent's `$guarded` rules as well as `$fillable`.
  Model reads include relationships in `$with` and omit relationships in `$hidden`.
  Review `zero:exposure` and regenerate contracts after changing these settings.
- PostgreSQL permission updates now maintain grants for the affected rule or domain.
  Before upgrading an installation with maintained permissions, pause traffic and
  drain old workers. Deploy the new code, refresh Laravel's config cache if used,
  and run `php artisan permissions:rebuild` before resuming traffic with new workers.
  Applications own any quota on the number of effective grants.
- React query results no longer expose `render()` or the `RenderHandlers` type.
  Switch on `query.status` and read `query.data` and `query.error` directly.
- Laravel ULID keys are supported in permission projections and prepared mutations.
- The Todos demo now uses the Vite core required by Vite+ 1.8.0. CI builds the
  demo with the same command used during setup.

Upgrade the PHP, client, and optional table packages together to **0.16.0**.
Regenerate and deploy the PHP and TypeScript contracts together. The Zero client
and cache remain pinned to **1.11.4**.

## [0.15.0] - 2026-11-23

- `php artisan zero:setup` checks PostgreSQL, guides Laravel session configuration,
  offers installed integrations, and generates contracts. Zero also registers
  with Laravel's dev runner. Applications can use the built-in user context.
- Generated support files live in `resources/js/zero/generated/`. Application
  modules such as `App/`, `tables/`, and `formbraid/` remain at the Zero import root.
- Tables can filter on related records and display related fields. Definitions
  with relations or display columns use protocol 3; scalar-only definitions
  without display columns keep protocol 2 and their saved views.
- Upgrade the PHP, client, and optional table packages together to **0.15.0**.
  Regenerate and deploy both sets of contracts together. Zero remains **1.11.4**.

## [0.14.0] - 2026-11-21

### Breaking live query migration

`Model::zeroQuery()` now declares live reads using Eloquent syntax. Ordinary
`Model::query()` still executes SQL. Regenerate and deploy the PHP registrations
and client contracts together; do not reuse old generated query identities.

| Before                                                    | After                                                  |
| --------------------------------------------------------- | ------------------------------------------------------ |
| Bare returned builder or `->all()`                        | `->get()`                                              |
| `->one()`                                                 | `->first()`, or `->find($id)` for a primary-key lookup |
| `where('status', 'IN', $list)`                            | `whereIn('status', $list)`                             |
| `whereExists('comments', ...)`                            | `whereHas('comments', ...)`; remove native hints       |
| `->start($row)` or the old cursor-based `->paginate(25)`  | `->cursorPaginate(25)` and paginator navigation        |
| `->infinite(25)`                                          | `Zero::scroll($query->paginate(25))`                   |
| `#[ZeroScope]`, `#[ZeroScopedBy]`, `addZeroGlobalScope()` | Eloquent `#[Scope]`, `#[ScopedBy]`, `addGlobalScope()` |

`paginate()` now means numbered pages. Like `simplePaginate()`, it has no count
query or last-page promise. See the [query guide](apps/docs/content/docs/0.x/docs/queries.mdx).

Use the Zero `/inertia` `InfiniteScroll` component with `Zero::scroll()` for
bidirectional automatic or manual loading and viewport-aware page URLs.
The component does not issue partial reloads or accept Inertia reload options.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.14.0**. Table protocol **v2** and Zero
**1.11.4** are unchanged.

## [0.13.0] - 2026-11-21

- Migrate supported Inertia forms by changing the `Form` and generated controller
  imports. A checked `to_route()` can navigate after the local write; `back()`
  preserves the current URL. On rejection, Zero rolls back the write and the form
  can recover its draft and field errors. Formbraid remains optional.
- A guarded, client-resolvable page with only live props can render its own
  pending insert or a previously synchronized query while access is checked.
  An unconditional `viewAny` can guard a live index independently of row visibility.
  Laravel still authorizes the server subscription and the write.
- Opt into `revocationNavigation: 'client'` to replace a revoked page inside
  Inertia when its guarded destination can be resolved safely. Full-document
  replacement remains the default.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.13.0**. Regenerate and deploy the PHP and
TypeScript contracts together. Table protocol **v2** and Zero **1.11.4** are unchanged.

## [0.12.0] - 2026-11-19

- Use Laravel controller authorization in generated queries and mutations. Mutations
  still run their authorization checks on the server.
- Check allowlisted class and instance abilities with the React `usePermission`
  hook without subscribing to business rows. Scoped class checks use a domain
  resolved from trusted server context rather than an arbitrary resource row.
- Declare a guarded page's revocation destination in its policy. When an approved
  page loses access, the Inertia adapter unmounts protected content and replaces
  the document so the destination does not restore the previous page's drafts.
  Initial denial does not redirect.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.12.0**. Regenerate and deploy the PHP and
TypeScript contracts together. Table protocol **v2** and Zero **1.11.4** are unchanged.

## [0.11.1] - 2026-11-17

- Preserve cached table rows, group metadata, expanded groups, and grown row
  windows across ordinary unmounts and React StrictMode effect replay. Render
  incomplete cached snapshots while remote work is pending instead of leaving
  the table loading after back navigation. Cleanup cancels background work and
  ignores stale responses without revoking authorization; confirmed access
  failures still clear protected data, with sessions isolated by actor/context.
- Align the workspace and Todos demo Vite core aliases with Vite+ **1.6.0** so
  demo setup and production builds use compatible tooling.
- Use patched HTTP telemetry instrumentation, add credential-redaction regression
  coverage, and refresh PHP, docs, and build-tool dependencies.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.11.1**. No public API or table protocol
change is required from **0.11.0**. Table protocol remains **v2**, Zero client/cache
remain pinned to **1.11.4**, and optional Formbraid packages remain on **^0.3.0**.

## [0.11.0] - 2026-11-14

- Add independent ascending or descending ordering at each table grouping level.
  Ordered `{ field, direction }` rules define grouping priority without changing
  row sorting. Carry the rules through Laravel declarations, generated live
  queries, group metadata, TypeScript sessions, and PHP/browser/Inertia URL state.
- Paginate group directories with NULLS LAST in both directions and scope cursors
  to the complete grouping rules. Invalidate metadata on grouping changes, ignore
  stale responses, and clear expansion on actual `setGroupBy` changes while
  allowing explicit controlled or URL restoration to restore expansion.
  Preserve grown row windows and authorized dirty or pending edits when regrouping.
- Patch docs Node-adapter and test DOM-parser dependencies, update Hono, and add
  security regression checks for protected static paths.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.11.0**. Table protocol **v2** replaces
`groupBy: ['status']` with `groupBy: [{ field: 'status', direction: 'asc' }]`,
including PHP defaults and saved views. Regenerate and deploy matching PHP and
TypeScript contracts together. Old v1 URLs and invalid v2 state fall back to the
whole namespace's application defaults; there is no automatic legacy conversion.
See the [grouping migration guide](packages/table/README.md#ordered-grouping-and-migration).
Zero client/cache remain pinned to **1.11.4**; optional Formbraid packages remain
on **^0.3.0**. Multi-sort, nested filters, authorization, and tenant scopes are unchanged.

## [0.10.0] - 2026-11-12

- Discover standalone query classes without routes. Public methods returning
  `ZeroQuery` generate callable native queries and `.live()` selections, with
  their own FormRequest validation and authorization on the existing transport.
  Standalone reads do not inherit page middleware or route model binding.
- Add first-class table URL state for filters, sorting, grouping, and expansion,
  with native history and optional Inertia support. Share validated state between
  PHP and TypeScript and coordinate independent page-level URL sources with
  debounced history updates. Include a two-source example and regression coverage.
- Update Zero client/cache compatibility to **1.11.4**, align Vite+ tooling, and
  isolate asynchronous hook progress. Refresh dependencies and docs-base **1.1.0**.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.10.0**, then regenerate and deploy PHP and
TypeScript contracts together. Upgrade Zero client and cache together to
**1.11.4**; optional Formbraid packages remain on **^0.3.0**. URL state is opt-in.

## [0.9.0] - 2026-11-10

- Discover participating models and table definitions in the application's
  Composer PSR-4 namespaces by default, with optional class and glob selections.
  Public reads now require
  `#[ZeroPublic]` on each model instead of `zero.public_models`; missing permission
  bindings still fail generation.
- Group generation, frontend, Wayfinder, and Formbraid settings and document them
  with Laravel-style configuration comments. Schema and frontend drivers are
  container-resolved classes. Detect React automatically from `package.json`.
  See the [configuration migration guide](apps/docs/content/docs/0.x/docs/configuration.mdx#migrating-the-previous-configuration)
  before regenerating existing applications.
- Enable `formbraid.enabled` to include forms in normal generation, read-only
  contract checks, and local cache startup. Keep `zero:formbraid` as an explicit
  generation command and document the application-owned runtime module.
- Add generated Inertia navigation bindings and opt-in `Link preload` for native
  Zero page queries on hover or keyboard focus, separate from Inertia HTTP
  prefetch. Support instant page shells with conservative route/input inference;
  Laravel's response supplies authoritative bindings and authorization remains
  required. Preloads are bounded, session-scoped, and released on identity changes.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.9.0**. Migrate the previous configuration,
mark public models with `#[ZeroPublic]`, then regenerate and deploy PHP and
TypeScript contracts together. Zero client/cache remain pinned to **1.11.3**;
optional Formbraid packages remain on **^0.3.0**. Inertia query preloading is opt-in
through the generated `@/zero/inertia` module.

## [0.8.0] - 2026-11-09

- Align the PHP, client, and table packages on **0.8.0** and enforce matching
  client/table versions during release validation.
- Add opt-in native Effect **4.0.2** schemas for generated queries and mutations.
  Set `zero.schema_driver` to `effect` and regenerate contracts to opt in. Zod
  remains the default; PHP registrations, wire encodings, and mutation
  fingerprints are unchanged. Core and table runtimes do not require Effect.
- Validate table metadata responses before publishing counts and groups, cancel
  obsolete requests, retain stale data after recoverable failures, and clear
  protected data after access denial. No runtime dependency, automatic retry,
  or timeout is added.
- Update vulnerable JavaScript and Symfony dependencies and preserve API
  generation compatibility with a targeted TypeDoc patch.

Upgrade `nickwelsh/zero-for-laravel`, `@nickwelsh/zero-for-laravel`, and the optional
`@nickwelsh/zero-table` together to **0.8.0**, then regenerate and deploy PHP and
TypeScript contracts together. Zero client/cache remain pinned to **1.11.3**;
optional Formbraid packages remain on **^0.3.0**. Effect users must install Effect
in their application. Existing Zod applications need no schema configuration change.

## [0.7.0] - 2026-11-05

- Add `@nickwelsh/zero-table` **0.1.0**, a headless editable table with React hooks,
  unstyled components, independent nested grouping, virtualized window/panel
  scrolling, and infinite live row prefixes. Laravel table definitions declare
  allowed filters, sorts and groups once and generate native Zero queries plus
  authorized SQL snapshot counts and directories.
- Add opt-in background preloading with a shared 1,000-requested-row / 8-query
  budget and batches of 100, configurable collapsed-group hover loading, and
  40-item viewport lookahead. Budgets constrain background demand, not explicit
  expansion, scrolling, or total native cache memory. Cold bulk hydration can
  still stall; no experimental Zero dependency patch is included.
- Add gated inline cell editing, scalar/custom editors, and an optional Formbraid
  bridge with searchable, independently resolved, infinite relation choices.
  Move the optional Formbraid integration to **0.3** across PHP and JavaScript.

Upgrade the PHP and client packages together to **0.7.0**, then regenerate and
deploy PHP/TypeScript contracts together. The table package requires client
**^0.7.0** and Zero client/cache **1.11.3**. Formbraid users must upgrade
`formbraid/laravel`, `@formbraid/core`, and `@formbraid/react` together to **^0.3.0**
and regenerate form descriptors. Counts remain snapshots, and background preload
defaults to off. Existing applications do not need Formbraid or the table package.

## [0.6.0] - 2026-11-04

- Add Formbraid **0.2** integration for native Zero controller mutations.
  `zero:formbraid` generates standard descriptors and bound factories from
  FormRequests: import a controller's `store` and render `<Form form={store} />`.
  Submissions retain Laravel validation, authoritative results, cancellation
  semantics, and the application's Zero session and mutation preparation.
- Add managed Casbin policies shared by Laravel Gates, Eloquent `visibleTo()`
  collections, and native Zero predicates. Transactional permission projections
  maintain grants, role assignments, and subject/resource facts without exposing
  private permission tables in browser schemas or query results.
- Add opt-in `VisibleToCurrentUser` global scoping, native subscribed access-loss
  handling, and advisory current-user permission predictions. Access invalidation
  affects only the relevant permission decisions; browser predictions never
  authorize reads or writes.
- Add application-owned typed Zero context, portable Eloquent-style scopes, and
  `withAttributes()` creation defaults. Explicit creation attributes take precedence;
  defaults do not stamp updates or replace authorization.
- Remove pre-controller-first compatibility APIs and legacy model definitions.
  Harden malformed-quote search parsing with a single-pass scanner, refresh API
  documentation, and update the authenticated shared-todos example.

Use matching PHP and JavaScript **v0.6.0** packages with Zero client/cache **1.11.3**.
Configure the application-owned context enum and resolver, migrate legacy model
definitions to the controller-first APIs, and regenerate/deploy PHP and TypeScript
contracts together. Policy visibility is opt-in: publish its configuration and
migrations, rebuild projections, and synchronize the publication before serving
protected live queries. Plan production migrations and incompatible queued work
separately; do not reset application data as an upgrade step. Formbraid support is
optional and requires its **0.2** packages.

## [0.5.0] - 2026-10-31

Initial release.

- Controller-first live queries and explicitly attributed mutations. Generation
  emits coordinated PHP registrations, native Zero requests/mutators, validators,
  result codecs, and named controller modules.
- Zero **1.11.3** native optimistic transactions, replay, progress, and persisted
  results. Committed outcomes recover after lost responses without repeating writes;
  generated, custom, and disabled optimism use the same protocol.
- Automatic Inertia live props with plain decoded rows, precise dates/cursors,
  partial/history handling, SSR loading shells, and identity-scoped subscriptions.
- Typed editable FormRequest inputs, finite enum/`in` choices, pagination reset,
  and opt-in scalar URL/history synchronization without server visits.
- Prepared UUID/ULID/time overrides, checked shared helpers, bounded keyed loops,
  lock/reload primitives, and unique-key conflict recovery for conditional insertion
  and explicit upserts. External work stays server-only and outbox-owned.
- Model visibility, context fills, column privacy, restricted PostgreSQL publications,
  and optional scoped Scout/Typesense search with authorized row hydration.
- Native query/mutation inference and optional Wayfinder `dev-next` page typing
  without duplicate global declarations.
- Local development commands, generated API documentation, a supervised todos demo,
  and real Laravel/PostgreSQL/Zero integration coverage.

Use matching PHP and JavaScript **v0.5.0** packages with Zero client/cache **1.11.3**.
Deploy generated PHP and TypeScript contracts together. Supported targets are PHP
8.3+, Laravel 12/13, PostgreSQL 15+, and React 18/19. Automatic live pages require
Inertia Laravel 3 and `@inertiajs/react` ^3.8.0.

[0.16.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.16.0
[0.15.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.15.0
[0.14.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.14.0
[0.13.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.13.0
[0.12.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.12.0
[0.11.1]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.11.1
[0.11.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.11.0
[0.10.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.10.0
[0.9.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.9.0
[0.8.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.8.0
[0.7.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.7.0
[0.6.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.6.0
[0.5.0]: https://github.com/nickwelsh/zero-for-laravel-monorepo/releases/tag/v0.5.0
