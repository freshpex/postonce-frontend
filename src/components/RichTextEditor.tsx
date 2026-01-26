import { useEffect, useCallback, useState } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListItemNode, ListNode } from '@lexical/list';
import { LinkNode, AutoLinkNode } from '@lexical/link';
import { 
  $getRoot, 
  $getSelection, 
  $isRangeSelection, 
  FORMAT_TEXT_COMMAND, 
  $createParagraphNode, 
  $createTextNode
} from 'lexical';
import { 
  Bold, 
  Italic, 
  Underline, 
  Smile,
  Hash,
  AtSign,
  AlignLeft,
  Strikethrough
} from 'lucide-react';

interface RichTextEditorProps {
  placeholder?: string;
  onChange: (text: string) => void;
  initialValue?: string;
  maxLength?: number;
}

// Common emojis for social media
const EMOJI_LIST = [
  '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
  '🙂', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘',
  '😎', '🤓', '🧐', '🤔', '🤨', '😐', '😑', '😶',
  '🙄', '😏', '😣', '😥', '😮', '🤐', '😯', '😪',
  '😫', '🥱', '😴', '😌', '😛', '😜', '😝', '🤤',
  '🔥', '💯', '✨', '⭐', '🌟', '💫', '🎉', '🎊',
  '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍',
  '👍', '👎', '👏', '🙌', '🤝', '👊', '✊', '🤞',
  '✅', '❌', '💡', '📌', '🎯', '🚀', '💪', '🙏'
];

// Common hashtags suggestions
const HASHTAG_SUGGESTIONS = [
  '#marketing', '#business', '#entrepreneur', '#socialmedia',
  '#digitalmarketing', '#branding', '#content', '#growth',
  '#startup', '#success', '#motivation', '#inspiration',
  '#tech', '#innovation', '#ai', '#trending'
];

function EmojiPicker({ onSelect, onClose }: { onSelect: (emoji: string) => void; onClose: () => void }) {
  return (
    <div className="absolute top-full left-0 mt-2 p-3 bg-white border border-gray-200 rounded-xl shadow-xl z-50 w-72">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Emojis</span>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-sm">✕</button>
      </div>
      <div className="grid grid-cols-8 gap-1 max-h-48 overflow-y-auto">
        {EMOJI_LIST.map((emoji, index) => (
          <button
            key={index}
            type="button"
            onClick={() => { onSelect(emoji); onClose(); }}
            className="p-1.5 hover:bg-gray-100 rounded text-lg transition-colors"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}

function HashtagPicker({ onSelect, onClose }: { onSelect: (tag: string) => void; onClose: () => void }) {
  return (
    <div className="absolute top-full left-0 mt-2 p-3 bg-white border border-gray-200 rounded-xl shadow-xl z-50 w-64">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Popular Hashtags</span>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-sm">✕</button>
      </div>
      <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
        {HASHTAG_SUGGESTIONS.map((tag, index) => (
          <button
            key={index}
            type="button"
            onClick={() => { onSelect(tag + ' '); onClose(); }}
            className="px-2 py-1 bg-postonce-accent/10 text-postonce-accent text-sm rounded-full hover:bg-postonce-accent/20 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showHashtagPicker, setShowHashtagPicker] = useState(false);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);

  const updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      setIsBold(selection.hasFormat('bold'));
      setIsItalic(selection.hasFormat('italic'));
      setIsUnderline(selection.hasFormat('underline'));
      setIsStrikethrough(selection.hasFormat('strikethrough'));
    }
  }, []);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        updateToolbar();
      });
    });
  }, [editor, updateToolbar]);

  const formatText = (format: 'bold' | 'italic' | 'underline' | 'strikethrough') => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
  };

  const insertText = (text: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        selection.insertText(text);
      } else {
        const root = $getRoot();
        const lastChild = root.getLastChild();
        if (lastChild) {
          lastChild.selectEnd();
          const newSelection = $getSelection();
          if ($isRangeSelection(newSelection)) {
            newSelection.insertText(text);
          }
        }
      }
    });
    editor.focus();
  };

  const toolbarButtonClass = (active: boolean) => 
    `p-2 rounded-lg transition-all ${
      active 
        ? 'bg-postonce-accent text-white shadow-md' 
        : 'hover:bg-gray-100 text-gray-600'
    }`;

  return (
    <div className="flex items-center gap-1 p-3 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white rounded-t-xl flex-wrap">
      {/* Text Formatting */}
      <div className="flex items-center gap-1 pr-2 border-r border-gray-200">
        <button
          type="button"
          onClick={() => formatText('bold')}
          className={toolbarButtonClass(isBold)}
          title="Bold (Ctrl+B)"
        >
          <Bold className="w-4 h-4" />
        </button>
        
        <button
          type="button"
          onClick={() => formatText('italic')}
          className={toolbarButtonClass(isItalic)}
          title="Italic (Ctrl+I)"
        >
          <Italic className="w-4 h-4" />
        </button>
        
        <button
          type="button"
          onClick={() => formatText('underline')}
          className={toolbarButtonClass(isUnderline)}
          title="Underline (Ctrl+U)"
        >
          <Underline className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => formatText('strikethrough')}
          className={toolbarButtonClass(isStrikethrough)}
          title="Strikethrough"
        >
          <Strikethrough className="w-4 h-4" />
        </button>
      </div>

      {/* Insert Tools */}
      <div className="flex items-center gap-1 px-2 border-r border-gray-200 relative">
        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className={toolbarButtonClass(showEmojiPicker)}
          title="Insert Emoji"
        >
          <Smile className="w-4 h-4" />
        </button>
        {showEmojiPicker && (
          <EmojiPicker 
            onSelect={insertText} 
            onClose={() => setShowEmojiPicker(false)} 
          />
        )}

        <button
          type="button"
          onClick={() => setShowHashtagPicker(!showHashtagPicker)}
          className={toolbarButtonClass(showHashtagPicker)}
          title="Insert Hashtag"
        >
          <Hash className="w-4 h-4" />
        </button>
        {showHashtagPicker && (
          <HashtagPicker 
            onSelect={insertText} 
            onClose={() => setShowHashtagPicker(false)} 
          />
        )}

        <button
          type="button"
          onClick={() => insertText('@')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-all text-gray-600"
          title="Mention"
        >
          <AtSign className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-1 pl-2">
        <button
          type="button"
          onClick={() => insertText('\n\n')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-all text-gray-600"
          title="New Paragraph"
        >
          <AlignLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Keyboard shortcuts hint */}
      <div className="hidden md:flex items-center gap-2 text-xs text-gray-400">
        <span className="px-1.5 py-0.5 bg-gray-100 rounded">Ctrl+B</span>
        <span className="px-1.5 py-0.5 bg-gray-100 rounded">Ctrl+I</span>
        <span className="px-1.5 py-0.5 bg-gray-100 rounded">Ctrl+U</span>
      </div>
    </div>
  );
}

function InitialValuePlugin({ value }: { value?: string }) {
  const [editor] = useLexicalComposerContext();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!value || initialized) {
      return;
    }

    editor.update(() => {
      const root = $getRoot();
      // Only initialize if empty
      if (root.getTextContent().trim() === '') {
        root.clear();
        const paragraph = $createParagraphNode();
        // Strip HTML tags for plain text content
        const plainText = value.replace(/<[^>]*>/g, '');
        paragraph.append($createTextNode(plainText));
        root.append(paragraph);
        setInitialized(true);
      }
    });
  }, [editor, value, initialized]);

  return null;
}

function PlainTextPlugin({ onChange }: { onChange: (text: string) => void }) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const root = $getRoot();
        const text = root.getTextContent();
        onChange(text);
      });
    });
  }, [editor, onChange]);

  return null;
}

function AutoFocusPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    // Delay focus slightly to ensure DOM is ready
    const timer = setTimeout(() => {
      editor.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, [editor]);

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
      root: 'outline-none',
      paragraph: 'mb-1 leading-relaxed',
      text: {
        bold: 'font-bold',
        italic: 'italic',
        underline: 'underline',
        strikethrough: 'line-through',
      },
      link: 'text-blue-600 underline cursor-pointer',
    },
    nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, LinkNode, AutoLinkNode],
    onError: (error: Error) => {
      console.error('Lexical Error:', error);
    },
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white focus-within:border-postonce-accent focus-within:ring-4 focus-within:ring-postonce-accent/10 transition-all">
        <ToolbarPlugin />
        <InitialValuePlugin value={initialValue} />
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable 
                className="min-h-[180px] max-h-[300px] overflow-y-auto p-4 outline-none text-gray-800 text-base leading-relaxed"
                style={{ 
                  direction: 'ltr',
                  textAlign: 'left',
                  unicodeBidi: 'plaintext'
                }}
              />
            }
            placeholder={
              <div 
                className="absolute top-4 left-4 text-gray-400 pointer-events-none select-none"
                style={{ direction: 'ltr', textAlign: 'left' }}
              >
                {placeholder}
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>
        <HistoryPlugin />
        <PlainTextPlugin onChange={onChange} />
        <AutoFocusPlugin />
      </div>
    </LexicalComposer>
  );
};
