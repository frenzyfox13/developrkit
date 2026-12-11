// ============================================================================
// DeveloprKit Read-Only Zero-Auth MCP Endpoint (Netlify Function v2)
// Route: /api/mcp -> /.netlify/functions/mcp
// Protocol: Streamable HTTP JSON-RPC 2.0 (2024-11-05 / 2025-03-26 compatible)
// Tools exposed (zero auth, zero writes):
//   1. search_developrkit
//   2. list_skills
//   3. get_install_command
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AGENT_SKILLS, SKILL_DOMAINS } from '../../src/data/agentSkills.js';

const SITE_ORIGIN = 'https://developrkit.netlify.app';
const SERVER_INFO = {
  name: 'developrkit-mcp',
  version: '1.0.0',
};
const PROTOCOL_VERSION = '2024-11-05';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
};

function loadRegistryIndex() {
  const candidates = [
    path.resolve(process.cwd(), 'public/r/index.json'),
    path.resolve(
      path.dirname(fileURLToPath(import.meta.url)),
      '../../public/r/index.json'
    ),
  ];

  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        return Array.isArray(parsed?.items) ? parsed.items : [];
      }
    } catch {
      // Try next candidate path
    }
  }
  return [];
}

const TOOLS_MANIFEST = [
  {
    name: 'search_developrkit',
    description:
      'Search DeveloprKit Lab React/WebGL components, 30 starter Themes, and 19 AI SKILL.md rules by keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search term (e.g. "aurora", "linear", "react", "taste").',
        },
        kind: {
          type: 'string',
          enum: ['all', 'component', 'theme', 'skill'],
          description: 'Optional resource type filter (defaults to "all").',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'list_skills',
    description:
      'List curated open-source SKILL.md blueprints available in DeveloprKit, optionally filtered by domain.',
    inputSchema: {
      type: 'object',
      properties: {
        domain: {
          type: 'string',
          enum: ['All', ...SKILL_DOMAINS],
          description: 'Optional domain filter (Design, Frontend, Motion, Automation, Research).',
        },
      },
    },
  },
  {
    name: 'get_install_command',
    description:
      'Return the ready-to-run npx shadcn@latest add command for any Lab component or Theme, or CLI install command + SKILL.md for an AI Skill.',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description:
            'Registry item name (e.g. "border-beam-card", "theme-linear-dark") or skill ID (e.g. "taste-skill").',
        },
        client: {
          type: 'string',
          enum: ['cursor', 'claude', 'antigravity'],
          description: 'Target folder for skill CLI installers (defaults to "cursor").',
        },
      },
      required: ['id'],
    },
  },
];

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

function handleToolCall(name, args = {}) {
  const registryItems = loadRegistryIndex();

  if (name === 'search_developrkit') {
    const query = String(args.query || '').trim().toLowerCase();
    const kind = String(args.kind || 'all').toLowerCase();
    const matches = [];

    if (kind === 'all' || kind === 'component' || kind === 'theme') {
      registryItems.forEach((item) => {
        const isTheme = item.type === 'registry:style' || item.name.startsWith('theme-');
        if (kind === 'component' && isTheme) return;
        if (kind === 'theme' && !isTheme) return;

        const hay = `${item.name} ${item.title || ''} ${item.category || ''} ${item.industry || ''} ${item.description || ''}`.toLowerCase();
        if (!query || hay.includes(query)) {
          matches.push({
            kind: isTheme ? 'theme' : 'component',
            id: item.name,
            title: item.title || item.name,
            description: item.description || '',
            install: `npx shadcn@latest add ${item.url || `${SITE_ORIGIN}/r/${item.name}.json`}`,
          });
        }
      });
    }

    if (kind === 'all' || kind === 'skill') {
      AGENT_SKILLS.forEach((skill) => {
        const hay = `${skill.id} ${skill.name} ${skill.domain} ${skill.summary} ${skill.tags.join(' ')}`.toLowerCase();
        if (!query || hay.includes(query)) {
          matches.push({
            kind: 'skill',
            id: skill.id,
            domain: skill.domain,
            trending: Boolean(skill.trending),
            description: skill.summary,
            url: `${SITE_ORIGIN}/?tab=skills`,
          });
        }
      });
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              query,
              kind,
              count: matches.length,
              results: matches.slice(0, 25),
            },
            null,
            2
          ),
        },
      ],
    };
  }

  if (name === 'list_skills') {
    const domain = String(args.domain || 'All').trim();
    const filtered = AGENT_SKILLS.filter(
      (skill) => !domain || domain === 'All' || skill.domain === domain
    ).map((skill) => ({
      id: skill.id,
      name: skill.name,
      domain: skill.domain,
      trending: Boolean(skill.trending),
      source: skill.source || 'DeveloprKit Curated',
      summary: skill.summary,
      tags: skill.tags,
    }));

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              domain,
              count: filtered.length,
              skills: filtered,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  if (name === 'get_install_command') {
    const cleanId = String(args.id || '').trim().toLowerCase();
    const client = String(args.client || 'cursor').toLowerCase();
    const dirMap = {
      cursor: '.cursor/skills',
      claude: '.claude/skills',
      antigravity: '.agent/skills',
    };
    const targetDir = dirMap[client] || '.cursor/skills';

    const matchedRegistry = registryItems.find(
      (item) =>
        item.name.toLowerCase() === cleanId ||
        item.name.toLowerCase() === `theme-${cleanId}`
    );

    if (matchedRegistry) {
      const jsonUrl =
        matchedRegistry.url || `${SITE_ORIGIN}/r/${matchedRegistry.name}.json`;
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                kind: matchedRegistry.type,
                id: matchedRegistry.name,
                title: matchedRegistry.title,
                command: `npx shadcn@latest add ${jsonUrl}`,
                jsonUrl,
              },
              null,
              2
            ),
          },
        ],
      };
    }

    const matchedSkill = AGENT_SKILLS.find(
      (skill) => skill.id.toLowerCase() === cleanId || skill.name.toLowerCase() === cleanId
    );

    if (matchedSkill) {
      const cliCommand = `mkdir -p ${targetDir}/${matchedSkill.id} && cat << 'EOF' > ${targetDir}/${matchedSkill.id}/SKILL.md\n${matchedSkill.skillMd}\nEOF`;
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                kind: 'skill',
                id: matchedSkill.id,
                domain: matchedSkill.domain,
                command: cliCommand,
                skillMd: matchedSkill.skillMd,
              },
              null,
              2
            ),
          },
        ],
      };
    }

    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: `No DeveloprKit registry item or AI skill found for "${cleanId}". Call search_developrkit first to browse valid IDs.`,
        },
      ],
    };
  }

  return {
    isError: true,
    content: [
      {
        type: 'text',
        text: `Unknown tool: ${name}`,
      },
    ],
  };
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (req.method === 'GET') {
    return jsonResponse({
      name: SERVER_INFO.name,
      version: SERVER_INFO.version,
      transport: 'streamable-http',
      auth: 'none (read-only)',
      tools: TOOLS_MANIFEST.map((tool) => tool.name),
      llmsTxt: `${SITE_ORIGIN}/llms.txt`,
      registryIndex: `${SITE_ORIGIN}/r/index.json`,
    });
  }

  if (req.method !== 'POST') {
    return jsonResponse(
      { error: 'Method not allowed. Send JSON-RPC 2.0 POST requests.' },
      405
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return jsonResponse(
      {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON body.' },
      },
      400
    );
  }

  const { id = null, method, params = {} } = body || {};

  // JSON-RPC notifications (no id) require empty 202 acknowledgement
  if (method === 'notifications/initialized' && id === null) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === 'initialize') {
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
      },
    });
  }

  if (method === 'ping') {
    return jsonResponse({ jsonrpc: '2.0', id, result: {} });
  }

  if (method === 'tools/list') {
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: {
        tools: TOOLS_MANIFEST,
      },
    });
  }

  if (method === 'tools/call') {
    const toolResult = handleToolCall(params?.name, params?.arguments);
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: toolResult,
    });
  }

  return jsonResponse(
    {
      jsonrpc: '2.0',
      id,
      error: {
        code: -32601,
        message: `Method not found: ${method || 'unknown'}`,
      },
    },
    404
  );
}

