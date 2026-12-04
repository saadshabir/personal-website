import ArticleHeader from "@/components/ArticleHeader";
import ArticleStructuredData from "@/components/ArticleStructuredData";
import IntentLink from "@/components/IntentLink";
import { getArticleMetadata } from "@/lib/seo";
import "../article.css";

const slug = "ztap-startup";
const source = "https://github.com/saadshabir/ZTAP/blob/3bc2cbb4bbe9a415a2944a2656e1f24f490fd0a4";

export const metadata = getArticleMetadata(slug);

export default function ZtapStartupPage() {
  return (
    <article className="article-page">
      <ArticleStructuredData slug={slug} />
      <ArticleHeader slug={slug} />
      <div className="article-prose">
        <div className="article-body">
          <p>
            ZTAP took about 212 ms to start in my local test. i tried timing
            just the part where it reads from Kubernetes. the fake API had one
            Node, one Namespace, and no policies. even with that little to
            read, all five runs took between 100 and 103 ms.
          </p>
          <p>
            ZTAP is my Linux node agent. it watches Kubernetes for policy
            changes and installs eBPF rules for the containers they apply to.
            the kernel keeps enforcing the last policy through a restart, but
            the agent still needs to catch up on any Pods that appeared while
            it was down. i covered the restart behavior in{" "}
            <IntentLink href="/writing/ztap-native-policy-persistent-enforcement" className="article-link">
              Native Policy, Persistent Enforcement
            </IntentLink>.
          </p>

          <h2>waiting for Kubernetes at startup</h2>
          <p>
            the agent starts four informers, one each for Pods, Namespaces,
            Nodes, and NetworkPolicies. an informer lists the objects that
            already exist, keeps a local copy, and watches for changes. until
            that first list arrives, the agent can’t tell whether an empty
            policy cache means the cluster has no policies.
          </p>
          <p>
            i used <code className="inline-code">WaitForCacheSync</code> to wait
            for those lists. it checks the informers immediately, then polls
            every 100 ms. if the last informer finishes half a millisecond
            after the first check, the agent still has 99.5 ms to wait.
          </p>
          <p>
            i switched to the readiness signal on each informer’s event
            handler. by the time all four have fired, the caches are up to
            date and the handlers have finished processing the initial adds.
            waiting for the adds too means a late callback can’t queue a
            second compile of the policy we just installed.{" "}
            <a className="article-link" href={`${source}/internal/cli/native_agent_linux.go#L170-L195`}>Startup code</a>
          </p>
          <div className="table-scroll">
            <table className="measurement-table">
              <caption>December 1 local medians on arm64 Linux, using two CPUs</caption>
              <thead>
                <tr><th scope="col">what i timed</th><th scope="col">before</th><th scope="col">after</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">four informers ready</th><td className="measurement-value">101.84 ms</td><td className="measurement-value">0.423 ms</td></tr>
                <tr><th scope="row">full agent activation</th><td className="measurement-value">212.27 ms</td><td className="measurement-value">109.39 ms</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            the 241× speedup in the first row is for informer startup alone.
            the full test also resolves real container cgroups, compiles
            policy, and applies it in the Linux kernel. it checks the agent’s
            metrics every 100 ms. across six starts per version, the median
            fell from 212 to 109 ms, about one check earlier.{" "}
            <a className="article-link" href={`${source}/docs/evidence/performance-2026-12-01/measurements.txt`}>Raw samples and environment</a>
          </p>

          <h2>compiling and applying policy</h2>
          <p>
            in the compiler benchmark, each policy lets ten Pods reach ten
            destinations. that gives me 100 rules per policy, or 2,500 rules
            across all 25 policies.
          </p>
          <p>
            i used to put all 2,500 rules in one Go map, with the cgroup ID in
            every key, then copy them out and sort them. since each rule belongs
            to one cgroup, i gave each cgroup its own map. now the compiler
            visits the cgroups in order and only has ten rules to sort at a
            time in this benchmark. compilation went from 717 to 341 µs in
            the December run. those measurements
            predate a later change that also narrows Pod searches by namespace.
          </p>
          <p>
            the encoder then turns those rules into keys for the kernel maps.
            i had another Go map here just to remove duplicates. reading the
            keys back out scrambled the order the compiler had put them in.
            now the encoder appends the keys to a slice. sorting that slice
            for the kernel puts duplicates next to each other, so one pass
            removes them. encoding the same 2,500 rules went from 415 to
            50.5 µs and from 62 allocations to 11.{" "}
            <a className="article-link" href={`${source}/internal/enforcer/engine_keys.go`}>Encoder implementation</a>
          </p>
          <p>
            when a policy changes, the kernel keeps using the active policy
            while the agent clears space in the other slot.
            it can now collect and delete old entries in batches across the
            subject and address maps too. i timed three updates per version
            on a real kernel. the slowest went from 6.26 to 4.87 ms.
            both versions passed the TCP, UDP, and flow-accounting checks.{" "}
            <a className="article-link" href={`${source}/docs/performance.md#local-startup-and-reconciliation-comparison`}>Benchmark details</a>
          </p>

          <p>
            timing an update from the outside gave almost the same result
            both times, 104.06 ms before and 103.65 ms after. the agent waits
            50 ms to collect changes that can share a compile, and my test
            reads the active policy version every 100 ms. an update that takes
            effect at 55 ms looks the same to that test as one that takes
            effect at 95 ms. to measure the difference i’d need a timestamp
            from the slot switch itself.
          </p>

          <h2>Docker rebuilds</h2>
          <p>
            i wanted to be able to change a line in the CLI without
            recompiling its dependencies. the Dockerfile now uses{" "}
            <code className="inline-code">go list -deps</code> to get the
            external packages the binary needs. a separate stage takes the
            sorted list and compiles them. editing the CLI makes Docker check
            the list again, but as long as the imports and module versions
            stay the same it can reuse the compiled packages.{" "}
            <a className="article-link" href={`${source}/Dockerfile`}>Dockerfile</a>
          </p>
          <p>
            on my warm local builder, the binary build step took 1.0 s after
            a CLI edit and 0.7 s when i changed just the commit SHA. edits to
            docs, examples, or tests hit the cache on every step when i kept
            the SHA fixed. the compiled packages added 105 MiB to the exported
            arm64 build cache. the image i ship contains the binary and CA
            certificates.
          </p>
          <p>
            the rollout test built the binary again just to get a second
            image ID. it can use the same binary for both images, so i based
            the second image on <code className="inline-code">ztap:dev</code>
            {" "}and changed one label. that gave it a different ID with the
            same filesystem layers. on a warm builder the second image took
            2.46 s to build the old way and 0.39 s with the label change
            (one local run each).{" "}
            <a className="article-link" href={`${source}/.github/workflows/migration-ci.yml#L429-L438`}>Rollout workflow</a>
          </p>

          <h2 id="codebase-size">reducing the size of the codebase</h2>
          <p>
            ZTAP had 86,110 lines of Go, including tests and generated files.
            about half of those lines were in two generated files that stored
            the compiled eBPF program, one copy for each byte order. each
            object was about 349 kB. even the four bytes at the start of the
            ELF header took up sixteen characters in the generated string
            (<code className="inline-code">\x7f\x45\x4c\x46</code>).
          </p>
          <p>
            i compressed both objects with gzip and embedded them as
            base64 text. the loader unpacks the one it needs once per process.
            that brought the Go line count down to 42,515 and the checkout
            from 5.56 MB to 2.70 MB, a 51.4% reduction.
          </p>

          <p>
            i compared both unpacked objects byte for byte with the originals, then ran the
            privileged Linux enforcement tests. both objects matched and the
            tests passed.
          </p>
        </div>
      </div>
    </article>
  );
}
