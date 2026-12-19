import Link from 'next/link'
import type { AppleAppDefinition } from '@/lib/apple-apps'

function AppBreadcrumb({
  app,
  current,
}: {
  app: AppleAppDefinition
  current: 'overview' | 'privacy' | 'support'
}) {
  const basePath = `/products/${app.slug}`
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
        <Link href="/products" className="hover:text-teal-600">
          Products
        </Link>
        <span>/</span>
        {current === 'overview' ? (
          <span className="text-gray-900 font-medium">{app.name}</span>
        ) : (
          <>
            <Link href={basePath} className="hover:text-teal-600">
              {app.name}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium capitalize">{current}</span>
          </>
        )}
      </nav>

      <div className="flex items-center gap-4 text-sm font-medium">
        <Link
          href={basePath}
          className={
            current === 'overview'
              ? 'text-teal-600 underline underline-offset-4'
              : 'text-gray-600 hover:text-teal-600'
          }
        >
          Overview
        </Link>
        <Link
          href={`${basePath}/support`}
          className={
            current === 'support'
              ? 'text-teal-600 underline underline-offset-4'
              : 'text-gray-600 hover:text-teal-600'
          }
        >
          Support
        </Link>
        <Link
          href={`${basePath}/privacy`}
          className={
            current === 'privacy'
              ? 'text-teal-600 underline underline-offset-4'
              : 'text-gray-600 hover:text-teal-600'
          }
        >
          Privacy Policy
        </Link>
      </div>
    </div>
  )
}

export function AppleAppOverviewView({ app }: { app: AppleAppDefinition }) {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <AppBreadcrumb app={app} current="overview" />

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200">
            {app.platform} App
          </span>
          <span className="text-sm text-gray-500">{app.minimumOs}</span>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">{app.name}</h1>
        <p className="mt-2 text-lg font-medium text-teal-600">{app.subtitle}</p>
        <p className="mt-6 text-base text-gray-600 leading-relaxed">{app.summary}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={app.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
          >
            View Source on GitHub
          </Link>
          <Link
            href={`/products/${app.slug}/support`}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
          >
            App Support &amp; FAQ
          </Link>
          <Link
            href={`/products/${app.slug}/privacy`}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
          >
            Privacy Policy
          </Link>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {app.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-gray-200 bg-gray-50/50 p-5"
              >
                <h3 className="text-base font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">System Permissions</h2>
          <div className="space-y-4">
            {app.permissions.map((perm) => (
              <div key={perm.name} className="rounded-lg border border-gray-200 p-5">
                <h3 className="text-base font-semibold text-teal-700">{perm.name}</h3>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{perm.reason}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-lg border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">App Information</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="font-medium text-gray-500">Developer</dt>
              <dd className="text-gray-900 mt-0.5">EKLab</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-500">Platform</dt>
              <dd className="text-gray-900 mt-0.5">{app.platform}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-500">Compatibility</dt>
              <dd className="text-gray-900 mt-0.5">{app.minimumOs}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-500">Bundle Identifier</dt>
              <dd className="text-gray-900 mt-0.5 font-mono text-xs">{app.bundleId}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-500">Privacy</dt>
              <dd className="text-gray-900 mt-0.5">Data Not Collected (100% on-device)</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-500">Support Contact</dt>
              <dd className="mt-0.5">
                <a href="mailto:edward.wong@eklab.xyz" className="text-teal-600 hover:underline">
                  edward.wong@eklab.xyz
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  )
}

export function AppleAppPrivacyView({ app }: { app: AppleAppDefinition }) {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <AppBreadcrumb app={app} current="privacy" />

        <div className="mb-8">
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200 mb-3">
            {app.platform} App Privacy Policy
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {app.name} Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Last updated: {app.privacy.lastUpdated} &middot; Bundle ID:{' '}
            <span className="font-mono">{app.bundleId}</span>
          </p>
        </div>

        <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-5 mb-10">
          <p className="text-sm font-medium text-teal-900">{app.privacy.summary}</p>
        </div>

        <div className="space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">
              1. Information We Do Not Collect
            </h2>
            <p>{app.privacy.dataCollection}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">
              2. On-Device Data Storage
            </h2>
            <p>{app.privacy.localStorage}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">
              3. Permissions &amp; Network Usage
            </h2>
            <p className="mb-4">{app.privacy.networkUsage}</p>
            <ul className="list-disc pl-5 space-y-2">
              {app.permissions.map((perm) => (
                <li key={perm.name}>
                  <span className="font-semibold text-gray-800">{perm.name}:</span> {perm.reason}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">
              4. Third-Party Services &amp; Data Sharing
            </h2>
            <p>
              Because {app.name} does not collect or transmit personal data, EKLab does not share,
              sell, or disclose your data to any third parties, advertisers, or analytics providers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">
              5. Data Retention &amp; Deletion
            </h2>
            <p>{app.privacy.dataDeletion}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">6. Children&apos;s Privacy</h2>
            <p>
              {app.name} does not knowingly collect personal information from anyone, including
              children under the age of 13.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">
              7. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect app updates or legal
              requirements. Any changes will be posted on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-teal-600 mb-3">8. Contact Us</h2>
            <p className="mb-3">
              If you have any questions about this Privacy Policy or {app.name}, please contact
              EKLab:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Email:{' '}
                <a href="mailto:edward.wong@eklab.xyz" className="text-teal-600 hover:underline">
                  edward.wong@eklab.xyz
                </a>
              </li>
              <li>Phone: 416-837-2344</li>
              <li>Address: 120 Kenneth Rogers Cres, East Gwillimbury, ON, Canada L9N0S2</li>
              <li>
                General Site Privacy Policy:{' '}
                <Link href="/privacy" className="text-teal-600 hover:underline">
                  EKLab Privacy Policy
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export function AppleAppSupportView({ app }: { app: AppleAppDefinition }) {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <AppBreadcrumb app={app} current="support" />

        <div className="mb-8">
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200 mb-3">
            {app.platform} App Support
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {app.name} Support
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Need help installing, configuring, or troubleshooting {app.name}? Review the setup
            guide and FAQ below, or contact our team directly.
          </p>
        </div>

        <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Support</h2>
          <p className="text-sm text-gray-600 mb-4">
            We typically respond to support inquiries within 1–2 business days. Please include your{' '}
            {app.platform} version and a brief description of the issue.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded-md border border-gray-200 p-4">
              <div className="font-semibold text-gray-900">Email</div>
              <a
                href={`mailto:edward.wong@eklab.xyz?subject=${encodeURIComponent(`${app.name} Support`)}`}
                className="mt-1 inline-block text-teal-600 hover:underline break-all"
              >
                edward.wong@eklab.xyz
              </a>
            </div>
            <div className="bg-white rounded-md border border-gray-200 p-4">
              <div className="font-semibold text-gray-900">Issue Tracker</div>
              <Link
                href={app.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-teal-600 hover:underline"
              >
                GitHub Issues
              </Link>
            </div>
            <div className="bg-white rounded-md border border-gray-200 p-4">
              <div className="font-semibold text-gray-900">Phone &amp; Web</div>
              <div className="mt-1 text-gray-600">
                <a href="tel:416-837-2344" className="hover:text-teal-600">
                  416-837-2344
                </a>{' '}
                &middot;{' '}
                <Link href="/contact" className="text-teal-600 hover:underline">
                  Contact Form
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Getting Started</h2>
          <p className="text-sm text-gray-500 mb-4">System requirements: {app.minimumOs}</p>
          <ol className="list-decimal pl-5 space-y-3 text-gray-600">
            {app.support.setupSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {app.support.faqs.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-gray-200 p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
