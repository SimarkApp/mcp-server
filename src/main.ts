#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { createResource } from './resource.js'
import { handleInitialized } from './session.js'
import { registerNoteTools } from './tools/notes.js'
import { registerNotebookTools } from './tools/notebooks.js'
import { registerTagTools } from './tools/tags.js'

const appName = 'Simark'

function createServer() {
  const server = new McpServer({
    name: appName,
    title: `${appName}\'s MCP server`,
    websiteUrl: 'https://www.simark.link',
    version: '1.0.6',
  })
  createResource(server)
  registerNoteTools(server)
  registerNotebookTools(server)
  registerTagTools(server)
  handleInitialized(server)
  return server
}

serveStdio(createServer, {
  onerror: (error) => console.error(`${appName} MCP Server error:`, error),
});
console.error(`${appName} MCP Server running`)


