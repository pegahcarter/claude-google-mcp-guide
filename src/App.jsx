import { useState } from 'react'
import { plan } from './plan.js'
import { CHECKED, SERVICES } from './services.js'

const REDIRECT_URI = 'https://claude.ai/api/mcp/auth_callback'
const PERSONAL_URL =
  'https://console.cloud.google.com/auth/overview/personal?apis=ws,wsmcp,tasksmcp&clientType=web&isAgent=true'
const BUILT_IN_URL = 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors'
const DOCS_URL = 'https://developers.google.com/workspace/guides/configure-mcp-servers'

function Copy({ text }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="copy">
      <pre>{text}</pre>
      <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
    </div>
  )
}

function PersonalSteps() {
  return (
    <>
      <li>
        Open <a href={PERSONAL_URL}>Personal mode setup</a> and select or create a project.
      </li>
      <li>
        Name the client, keep the type <strong>Web application</strong>, and add this redirect URI:
        <Copy text={REDIRECT_URI} />
      </li>
      <li>
        Keep <strong>Use this client for an AI-powered agent</strong> selected, accept the data policy and continue.
        Copy the client ID and secret. The console enables the core Workspace APIs and MCP services for you.
      </li>
    </>
  )
}

function SharedSteps({ selected }) {
  const { gcloud, consoleUrl, scopes } = plan(selected)
  return (
    <>
      <li>
        In <a href="https://console.cloud.google.com/">Google Cloud Console</a>, create a project, then{' '}
        <a href={consoleUrl}>enable the APIs</a> or run:
        <Copy text={gcloud} />
      </li>
      <li>
        Under <strong>Google Auth Platform</strong>, set up <strong>Branding</strong>. Choose <strong>Internal</strong> if
        your organisation offers it, otherwise <strong>External</strong> and add each person as a test user under{' '}
        <strong>Audience</strong>.
      </li>
      <li>
        Under <strong>Data Access</strong>, add these scopes:
        <Copy text={scopes.join('\n')} />
      </li>
      <li>
        Under <strong>Clients</strong>, create a <strong>Web application</strong> client, select{' '}
        <strong>Use this client for an AI-powered agent</strong>, add this redirect URI, then copy the client ID and
        secret:
        <Copy text={REDIRECT_URI} />
      </li>
    </>
  )
}

export default function App() {
  const [ids, setIds] = useState(['tasks'])
  const [personal, setPersonal] = useState(true)
  const selected = SERVICES.filter((s) => ids.includes(s.id))
  const toggle = (id) => setIds((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]))

  return (
    <main>
      <h1>Connect Claude to Gmail, Google Tasks, Calendar and Drive with MCP</h1>
      <p>
        A setup guide for Google’s MCP servers: pick the services you want and get the APIs, scopes and server URLs to
        add to Claude as custom connectors, using your own Google Cloud project.
      </p>
      <p>
        This is a how-to guide. It does not run a service and it does not collect, store or process any data. You follow
        the steps with your own Google account and your own Google Cloud project, so nobody signs in through anyone
        else’s app.
      </p>

      <h2>Do you need a Google Cloud project?</h2>
      <p>
        Only if Claude has no built-in connector for what you want, or the built-in one does not do enough. Claude has{' '}
        <a href={BUILT_IN_URL}>built-in connectors</a> for Gmail, Calendar, Drive, Docs, Sheets and Slides, where you just
        sign in with Google.
      </p>
      <ul>
        <li>
          <strong>No project:</strong> “What’s on my calendar tomorrow?” Turn on the built-in Calendar connector.
        </li>
        <li>
          <strong>Project needed:</strong> “Add ‘renew passport’ to my to-do list.” Claude has no built-in Google Tasks
          connector, so you connect Google’s Tasks server with a client from your own project.
        </li>
      </ul>

      <fieldset>
        <legend>What do you want to connect?</legend>
        {SERVICES.map((s) => (
          <label key={s.id}>
            <input type="checkbox" checked={ids.includes(s.id)} onChange={() => toggle(s.id)} /> {s.name}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Who will sign in?</legend>
        <label>
          <input type="radio" name="who" checked={personal} onChange={() => setPersonal(true)} /> Only me
        </label>
        <label>
          <input type="radio" name="who" checked={!personal} onChange={() => setPersonal(false)} /> Other people too, or I
          want to limit the APIs and scopes
        </label>
      </fieldset>

      {selected.length === 0 ? (
        <p>Pick at least one service to see the steps.</p>
      ) : (
        <>
          <h2>Steps</h2>
          <ol>
            {personal ? <PersonalSteps /> : <SharedSteps selected={selected} />}
            <li>
              In claude.ai, go to <strong>Settings &gt; Connectors &gt; Add custom connector</strong>. Add one connector
              per service, put the client ID and secret under <strong>Advanced settings</strong>, then sign in with
              Google.
              {selected.map((s) => (
                <div key={s.id}>
                  <h3>{s.name}</h3>
                  <Copy text={s.url} />
                  {s.note && <p className="note">{s.note}</p>}
                </div>
              ))}
            </li>
          </ol>
        </>
      )}

      {personal ? (
        <p>
          Personal mode works only for the Google account that created the client, needs no app verification and has no
          7 day sign-in expiry. A project cannot be switched into or out of Personal mode later. Work accounts may still
          need an administrator to allow some scopes.
        </p>
      ) : (
        <p>
          An External app in <strong>Testing</strong> has its sign-ins{' '}
          <a href="https://developers.google.com/identity/protocols/oauth2#expiration">expire after 7 days</a>. To stop
          that, choose <strong>Audience &gt; Publish app</strong>. People then see an “unverified app” screen, and at most
          100 can sign in, until Google <a href="https://support.google.com/cloud/answer/13464323">verifies the app</a>.
          For that, the home page and privacy policy have to be on{' '}
          <a href="https://support.google.com/cloud/answer/13807376">a domain you own</a>. Google can turn down a{' '}
          <code>github.io</code> address as not registered to you.
        </p>
      )}
      <p>Keep your client secret private and never share it.</p>

      <h2>Google MCP server URLs for Claude</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>MCP server URL</th>
              <th>Built into Claude?</th>
            </tr>
          </thead>
          <tbody>
            {SERVICES.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>
                  <code>{s.url}</code>
                </td>
                <td>{s.builtIn ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Troubleshooting</h2>
      <h3>“redirect_uri_mismatch” when signing in</h3>
      <p>
        The client needs exactly <code>{REDIRECT_URI}</code> as an authorised redirect URI.
      </p>
      <h3>“Invalid token”, or “The caller does not have permission”</h3>
      <p>
        Check that the client has <strong>Use this client for an AI-powered agent</strong> selected, that both the API and
        its MCP service are enabled in the project that owns the client, and that you finished signing in.
      </p>
      <h3>You have to sign in again after a week</h3>
      <p>
        An External app in Testing has its sign-ins expire after 7 days. See{' '}
        <a href="https://developers.google.com/identity/protocols/oauth2#expiration">Google’s token expiry rules</a>.
      </p>
      <p>
        More errors are covered in <a href={DOCS_URL}>Google’s setup guide</a>.
      </p>

      <h2>Other Google products</h2>
      <p>
        Google Cloud products have their own MCP servers, which also need IAM roles. See the{' '}
        <a href="https://docs.cloud.google.com/mcp/supported-products">supported products list</a>.
      </p>
      <p>
        Steps checked against <a href={DOCS_URL}>Google’s setup guide</a> on {CHECKED}. If they differ, follow Google.
      </p>
    </main>
  )
}
