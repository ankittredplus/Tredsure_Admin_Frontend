import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { FontSize } from "./FontSize";
import { Underline } from "@tiptap/extension-underline";
import { Link } from "@tiptap/extension-link";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import { TextAlign } from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import FontSizeDropdown from "./FontSizeDropdown";
import { FontFamily } from "./FontFamily";
import "./SettingsRichText.css";

export default function SettingsRichText({value, onChange}) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      FontSize,
      FontFamily,
      Color,
      Link,
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({
      placeholder: "Enter Your Answer",
    }),
    ],
    content: value || "",
    onUpdate: ({ editor }) => {
  const html = editor.getHTML();
  onChange(html);
},
  });

  if (!editor) return null;

  const setLink = () => {
    const url = prompt("Enter URL");
    if (url) editor.chain().focus().setLink({ href: url }).run();
  };
useEffect(() => {
  if (editor && value !== editor.getHTML()) {
    editor.commands.setContent(value || "");
  }
}, [value, editor]);
  return (
    <div className="settings-editor">

      <EditorContent editor={editor} className="editor-content" />

      <div className="toolbar">

        {/* Font Size */}
        <FontSizeDropdown editor={editor} />

        <select
          className="toolbar-select"
          onChange={(e) =>
            editor.chain().focus().setFontFamily(e.target.value).run()
          }
        >
          <option value="Arial">Arial</option>
          <option value="sans">Sans</option>
          <option value="serif">Serif</option>
          <option value="monospace">Mono</option>
          <option value="Poppins">Poppins</option>
          <option value="Montserrat">Montserrat</option>
        </select>

        {/* Color */}
        <div className="color-wrapper">
          <input
            type="color"
            value={editor.getAttributes("textStyle").color || "#ffffff"}
            onChange={(e) =>
              editor.chain().focus().setColor(e.target.value).run()
            }
          />
        </div>

        {/* Bold */}
        <button
          className={`icon-btn ${editor.isActive("bold") ? "active" : ""}`}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <b>B</b>
        </button>

        {/* Italic */}
        <button
          className={`icon-btn ${editor.isActive("italic") ? "active" : ""}`}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <i>I</i>
        </button>

        {/* Underline */}
        <button
          className={`icon-btn ${editor.isActive("underline") ? "active" : ""}`}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <u>U</u>
        </button>

        {/* Link */}
        <button className="icon-btn" onClick={setLink}>
          🔗
        </button>

        {/* Align */}
        <button onClick={() => editor.chain().focus().setTextAlign("left").run()}>
          <span className="align-icon left">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
        <button onClick={() => editor.chain().focus().setTextAlign("center").run()}>
          <span className="align-icon center">
           <span></span>
           <span></span>
           <span></span>
         </span>
        </button>
        <button onClick={() => editor.chain().focus().setTextAlign("right").run()}>
          <span className="align-icon right">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

      </div>
    </div>
  );
}