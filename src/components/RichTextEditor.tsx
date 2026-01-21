import { useEffect } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListItemNode, ListNode } from '@lexical/list';
import { LinkNode } from '@lexical/link';
import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html';
import { 
  $getRoot, 
  $getSelection,
  FORMAT_TEXT_COMMAND,
  $createParagraphNode,
  $createTextNode,
  $isTextNode,
  type EditorState,
  type LexicalEditor
} from 'lexical';
import { 
  Bold, 
  Italic, 
  Underline, 
  Link as LinkIcon
} from 'lucide-react';

interface RichTextEditorProps {
  placeholder?: string;
  onChange: (html: string) => void;
  initialValue?: string;
}

function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();

  const formatText = (format: 'bold' | 'italic' | 'underline') => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
  };

  const insertLink = () => {
    const url = prompt('Enter URL:');
    if (url) {
      editor.update(() => {
        const selection = $getSelection();
        if (selection) {
          // Simple link insertion - you can enhance this
          const linkText = selection.getTextContent() || url;
          const textNode = $createTextNode(linkText);
          selection.insertNodes([textNode]);
        }
      });
    }
  };

  return (
    <div className="flex items-center gap-2 p-2 border-b border-gray-200 bg-gray-50 rounded-t-lg flex-wrap">
      <button
        type="button"
        onClick={() => formatText('bold')}
        className="p-2 hover:bg-gray-200 rounded transition-colors"
        title="Bold (Ctrl+B)"
      >
        <Bold className="w-4 h-4" />
      </button>
      
      <button
        type="button"
        onClick={() => formatText('italic')}
        className="p-2 hover:bg-gray-200 rounded transition-colors"
        title="Italic (Ctrl+I)"
      >
        <Italic className="w-4 h-4" />
      </button>
      
      <button
        type="button"
        onClick={() => formatText('underline')}
        className="p-2 hover:bg-gray-200 rounded transition-colors"
        title="Underline (Ctrl+U)"
      >
        <Underline className="w-4 h-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />
      
      <button
        type="button"
        onClick={insertLink}
        className="p-2 hover:bg-gray-200 rounded transition-colors"
        title="Insert Link"
      >
        <LinkIcon className="w-4 h-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      <select 
        onChange={(e) => {
          const size = e.target.value;
          editor.update(() => {
            const selection = $getSelection();
            if (selection) {
              // Apply text size styling
              selection.getNodes().forEach(node => {
                if ($isTextNode(node)) {
                  node.setStyle(`font-size: ${size}`);
                }
              });
            }
          });
        }}
        className="text-sm border border-gray-300 rounded px-2 py-1"
      >
        <option value="14px">Normal</option>
        <option value="12px">Small</option>
        <option value="18px">Large</option>
        <option value="24px">Extra Large</option>
      </select>
    </div>
  );
}

function InitialValuePlugin({ value }: { value?: string }) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (!value) {
      return;
    }

    editor.update(() => {
      const root = $getRoot();
      root.clear();

      const parser = new DOMParser();
      const dom = parser.parseFromString(value, 'text/html');
      const nodes = $generateNodesFromDOM(editor, dom);

      if (nodes.length === 0) {
        const paragraph = $createParagraphNode();
        paragraph.append($createTextNode(value));
        root.append(paragraph);
        return;
      }

      root.append(...nodes);
    });
  }, [editor, value]);

  return null;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ 
  placeholder = "What's on your mind?", 
  onChange,
  initialValue 
}) => {
  const initialConfig = {
    namespace: 'PostEditor',
    theme: {
      paragraph: 'mb-2',
      text: {
        bold: 'font-bold',
        italic: 'italic',
        underline: 'underline',
      },
    },
    nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, LinkNode],
    onError: (error: Error) => {
      console.error(error);
    },
  };

  const handleChange = (editorState: EditorState, editor: LexicalEditor) => {
    editorState.read(() => {
      const html = $generateHtmlFromNodes(editor);
      onChange(html);
    });
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
        <ToolbarPlugin />
        <InitialValuePlugin value={initialValue} />
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable 
                className="min-h-[150px] p-4 outline-none resize-none"
                style={{ caretColor: '#ff9900' }}
              />
            }
            placeholder={
              <div className="absolute top-4 left-4 text-gray-400 pointer-events-none">
                {placeholder}
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>
        <HistoryPlugin />
        <OnChangePlugin onChange={handleChange} />
      </div>
    </LexicalComposer>
  );
};
