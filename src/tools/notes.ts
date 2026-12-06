import type { McpServer } from '@modelcontextprotocol/server'
import { z } from 'zod'
import type { INoteInfo, INoteInfoMeta } from '../model.js'
import { fetchJSON } from '../api.js'

export function registerNoteTools(server: McpServer) {
  server.registerTool(
    'read-note-by-title',
    {
      description: `This tool is primarily designed to assist in extracting note links (e.g., "[[Note Title]]") from your note content.
These "note titles" can then be used to retrieve the full note documents; when retrieving a document via a note link, the 'fromNoteID' parameter must be included.
Alternatively, notes can also be retrieved by their title, in which case the 'fromNoteID' parameter is not required.`,
      inputSchema: z.object({
        noteTitle: z
          .string()
          .describe(`title of the note, it can be found within the note content in the form of a note link, formatted as [[note title]] without [[]]`,
          ),
        fromNoteID: z
            .string()
            .optional()
            .describe(`The ID of the source note (i.e., the '_id' field from the note document).`)
        }
      )
    },
    async ({noteTitle, fromNoteID}) => {
      const note: {ok: true, data: INoteInfo} | {ok: false, msg: string} = await fetchJSON(`/notetitle/${encodeURI(noteTitle)}`, {fromNoteID})
      if (!note.ok) {
        return {
          content: [
            {
              text: note.msg,
              type: 'text' as const,
            },
          ],
          isError: true
        }
      }
      return {
        content: [
          {
            text: JSON.stringify(note.data, null, 2),
            type: 'text' as const,
          }
        ],
      }
    }
  )

  server.registerTool(
    'read-note',
    {
      description: `Retrieve the complete note document using its 'noteID'.
This is the fastest way to access a note; use this method whenever the '_id' of the target note document is already known.
`,
      inputSchema: z.object({
        noteID: z
          .string()
          .describe(`The ID of the note (i.e., the '_id' field from the note document).`,
          )
      })
    },
    async ({noteID}) => {
      const note: {ok: true, data: INoteInfo } | {ok: false, msg: string} = await fetchJSON(`/note/${noteID}`, {})
      if (!note.ok) {
        return {
          content: [
            {
              text: note.msg,
              type: 'text'
            },
          ],
          isError: true
        }
      }
      return {
        content: [
          {
            text: JSON.stringify(note.data, null, 2),
            type: 'text'
          }
        ],
      }
    }
  )

  server.registerTool(
    'list-notes',
    {
      description: `List all notes with specified conditions.
  The result does not include 'content' key that carries the entire doc, only include summaries 'startContent'.
  You have to retrieve the full note content by calling \`read-note\`.
  `,
      inputSchema: z.object({
        notebookID: z
          .string()
          .optional()
          .describe(
            `ID of the notebook. i.e., the '_id' field from the notebook document`
          ),
        tags: z
          .array(z.string())
          .optional()
          .default([])
          .describe(
            `An array of tag name to filter. It always starts with '#'. You can retrieve a list of available tags from \`list-tags\`.`
          ),
        keyword: z.string().optional().describe(`Keyword to filter notes`),
        sort: z
          .enum(['dateUpdated', 'dateCreated', 'title'])
          .optional()
          .default('dateUpdated')
          .describe(`Sort the documents by the specified field`),
        ascending: z
          .boolean()
          .optional()
          .default(true)
          .describe(`The order of the output documents`),
        limit: z.number().optional().default(100).describe(`Limit the number of results returned`)
      })
    },
    async ({ notebookID, tags, keyword, sort, ascending, limit }) => {
      const result: {ok: false, msg: string} | {ok: true, data: INoteInfoMeta[]} = await fetchJSON('/listnotes/', {
        notebookID,
        tags,
        keyword,
        sort,
        ascending,
        limit
      })
      if (!result.ok) {
        return {
          content: [
            {
              type: 'text',
              text: result.msg 
            }
          ],
            isError: true
        }
      }
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result.data, null, 2)
          }
        ]
      }
    }
  )

  server.registerTool('create-note', {
    description: 'Create a new note in the database'
  },
    () => {
      return {
        content: [
          {
            type: 'text',
            text:  'MCP tools for actions such as creating or modifying notes have not yet been implemented. If you have an urgent need for these features, you can send an email to `bornbefreesolo@hotmail.com` to prompt the developer.' 
          }
        ],
        isError: true
      }
    }
  )
}
