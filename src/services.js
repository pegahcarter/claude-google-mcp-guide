// Source: https://developers.google.com/workspace/guides/configure-mcp-servers
export const CHECKED = '2026-12-22'

const service = (id, name, scopes, extra = {}) => ({
  id,
  name,
  url: `https://${id}mcp.googleapis.com/mcp/v1`,
  apis: [`${id}.googleapis.com`, `${id}mcp.googleapis.com`],
  scopes: scopes.map((s) => `https://www.googleapis.com/auth/${s}`),
  builtIn: false,
  ...extra,
})

export const SERVICES = [
  service('gmail', 'Gmail', ['gmail.readonly', 'gmail.compose', 'gmail.modify', 'gmail.settings.basic'], {
    builtIn: true,
    note: 'gmail.settings.basic is only needed to create filters.',
  }),
  service('drive', 'Drive', ['drive.readonly', 'drive.file'], { builtIn: true }),
  service('docs', 'Docs', ['drive.readonly', 'drive.file', 'documents.readonly', 'documents'], { builtIn: true }),
  service('sheets', 'Sheets', ['drive.readonly', 'drive.file', 'spreadsheets.readonly', 'spreadsheets'], { builtIn: true }),
  service('slides', 'Slides', ['drive.readonly', 'drive.file', 'presentations.readonly', 'presentations'], { builtIn: true }),
  service(
    'calendar',
    'Calendar',
    ['calendar.calendarlist.readonly', 'calendar.events.freebusy', 'calendar.events.readonly', 'calendar.events'],
    { builtIn: true, apis: ['calendar-json.googleapis.com', 'calendarmcp.googleapis.com'] },
  ),
  service(
    'chat',
    'Chat',
    [
      'chat.spaces.readonly',
      'chat.spaces.create',
      'chat.memberships.readonly',
      'chat.memberships',
      'chat.messages.readonly',
      'chat.messages.create',
      'chat.messages.reactions.create',
      'chat.users.readstate',
      'chat.users.spacesettings',
    ],
    { note: 'Sending messages and other writes also need a configured Chat app (see Google’s guide).' },
  ),
  service('tasks', 'Tasks', ['tasks.readonly', 'tasks'], { apis: ['tasksmcp.googleapis.com'] }),
  service('people', 'People (contacts)', ['directory.readonly', 'userinfo.profile', 'contacts.readonly'], {
    url: 'https://people.googleapis.com/mcp/v1',
    apis: ['people.googleapis.com'],
  }),
]
