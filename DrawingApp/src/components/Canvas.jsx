import { useRef, useState, useEffect } from "react";
import { useColor } from "../Context/useColor";
import { useSize } from "../Context/useSize";

const Canvas = () => {
  const canvasRef = useRef(null);
  const textInputRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const { tool, size, setTool } = useSize();
  const { color } = useColor();
  const [textBox, setTextBox] = useState(null);
  const [texts, setTexts] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const startDrawing = (e) => {
    if (tool === "text") return;

    setDrawing(true);
    const context = canvasRef.current.getContext("2d");
    const rect = canvasRef.current.getBoundingClientRect();
    context.beginPath();
    context.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const stopDrawing = () => {
    setDrawing(false);
    const context = canvasRef.current.getContext("2d");
    context.beginPath();
  };

  const draw = (e) => {
    if (!drawing || tool === "text") return;

    const context = canvasRef.current.getContext("2d");
    context.lineWidth = size;
    context.lineCap = "round";
    context.strokeStyle = color;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (tool === "eraser") {
      context.clearRect(x - 10, y - 10, 20, 20);
    } else {
      context.lineTo(x, y);
      context.stroke();
      context.beginPath();
      context.moveTo(x, y);
    }
  };

  const handleTextTool = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicked on existing text with a larger tolerance for small text
    const clickedTextIndex = texts.findIndex((t) => {
      // Create a temporary element to measure text dimensions
      const tempElement = document.createElement("div");
      tempElement.style.position = "absolute";
      tempElement.style.fontSize = `${t.fontSize}px`;
      tempElement.style.fontFamily = "Arial, sans-serif";
      tempElement.style.visibility = "hidden";
      tempElement.style.whiteSpace = "nowrap";
      tempElement.textContent = t.text;
      document.body.appendChild(tempElement);

      const textWidth = tempElement.offsetWidth;
      const textHeight = tempElement.offsetHeight;
      document.body.removeChild(tempElement);

      // Add padding for small text to make it easier to click
      const padding = Math.max(5, 20 - t.fontSize);

      return (
        x >= t.x - padding &&
        x <= t.x + textWidth + padding &&
        y >= t.y - padding &&
        y <= t.y + textHeight + padding
      );
    });

    if (clickedTextIndex !== -1) {
      // Edit existing text - use the exact same properties
      const textToEdit = texts[clickedTextIndex];
      setTextBox({
        ...textToEdit,
        index: clickedTextIndex,
      });

      // Prevent drawing when editing text
      e.stopPropagation();
      return;
    }

    // Only create new text if text tool is selected
    if (tool === "text") {
      // Create new text
      setTextBox({
        x,
        y,
        text: "",
        fontSize: size * 10,
        color: color,
        width: 100,
        height: 30,
      });
    }
  };

  const commitText = () => {
    if (!textBox) {
      return;
    }

    // Get the current text content directly from the DOM
    const currentText = textInputRef.current?.textContent || "";

    // If text is empty, delete it
    if (currentText.trim() === "") {
      if (textBox.index !== undefined) {
        // Remove text from array if it's empty
        const updatedTexts = [...texts];
        updatedTexts.splice(textBox.index, 1);
        setTexts(updatedTexts);
      }
      setTextBox(null);
      return;
    }

    if (textBox.index !== undefined) {
      // Update existing text
      const updatedTexts = [...texts];
      updatedTexts[textBox.index] = {
        x: textBox.x,
        y: textBox.y,
        text: currentText, // Use the current text from DOM
        fontSize: textBox.fontSize,
        color: textBox.color,
        width: textBox.width,
        height: textBox.height,
      };

      setTexts(updatedTexts);
    } else {
      // Add new text
      setTexts((prev) => [
        ...prev,
        {
          x: textBox.x,
          y: textBox.y,
          text: currentText, // Use the current text from DOM
          fontSize: textBox.fontSize,
          color: textBox.color,
          width: textBox.width,
          height: textBox.height,
        },
      ]);
    }
    setTextBox(null);
  };

  const handleMouseDownOnText = (e) => {
    e.stopPropagation();
    setIsDragging(true);

    // Calculate offset between mouse position and text position
    const rect = canvasRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - textBox.x;
    const offsetY = e.clientY - rect.top - textBox.y;
    setDragOffset({ x: offsetX, y: offsetY });
  };

  const handleMouseMove = (e) => {
    if (isDragging && textBox) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - dragOffset.x;
      const y = e.clientY - rect.top - dragOffset.y;

      setTextBox((prev) => ({
        ...prev,
        x,
        y,
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle cut event to delete text
  const handleCut = (e) => {
    // Allow the cut operation to proceed
    setTimeout(() => {
      // After cut, check if text is empty
      if (textInputRef.current && textInputRef.current.textContent === "") {
        commitText(); // This will delete the text if empty
      }
    }, 0);
  };

  // Handle key events for deletion - FIXED VERSION
  const handleKeyDown = (e) => {
    if (e.key === "Delete" || e.key === "Backspace") {
      // Get the current content directly from the DOM element
      const currentText = textInputRef.current?.textContent || "";

      // Check if all text is selected or about to be deleted
      const selection = window.getSelection();
      const selectedText = selection.toString();

      if (
        selectedText.length === currentText.length ||
        currentText.length === 1
      ) {
        // Schedule check after the deletion
        setTimeout(() => {
          if (textInputRef.current && textInputRef.current.textContent === "") {
            commitText(); // Delete the text box if empty
          }
        }, 0);
      }
    }

    // Save on Enter (but allow Shift+Enter for new lines)
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      commitText();
    }

    // Cancel on Escape
    if (e.key === "Escape") {
      setTextBox(null);
    }
  };

  // Handle clicks outside the text box
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (textInputRef.current && !textInputRef.current.contains(e.target)) {
        commitText();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [textBox]);

  // Auto-resize font based on text box size - only for new text
  useEffect(() => {
    if (textBox && textInputRef.current && textBox.index === undefined) {
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          const { width, height } = entry.contentRect;
          const newFontSize = Math.max(12, Math.min(width / 8, height / 1.5));

          setTextBox((prev) => ({
            ...prev,
            fontSize: newFontSize,
            width,
            height,
          }));
        }
      });

      resizeObserver.observe(textInputRef.current);

      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [textBox]);

  // Focus on text input when it appears
  useEffect(() => {
    if (textBox && textInputRef.current) {
      // Small delay to ensure the element is rendered
      setTimeout(() => {
        if (textInputRef.current) {
          textInputRef.current.focus();

          // Move cursor to end of text
          const range = document.createRange();
          const selection = window.getSelection();
          range.selectNodeContents(textInputRef.current);
          range.collapse(false);
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }, 10);
    }
  }, [textBox]);

  return (
    <div
      style={{
        textAlign: "center",
        justifyContent: "center",
        position: "relative",
        display: "inline-block",
      }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <canvas
        ref={canvasRef}
        width={window.innerWidth * 0.9}
        height={window.innerHeight * 0.9}
        style={{
          border: "1px solid gray",
          borderRadius: "40px",
          cursor:
            tool === "eraser"
              ? "url(/assets/eraser.png) 8 8, auto"
              : drawing
              ? "crosshair"
              : "default",
          margin: "20px",
          width: "90%",
          height: "90%",
        }}
        onMouseDown={startDrawing}
        onMouseUp={stopDrawing}
        onMouseMove={draw}
        onClick={handleTextTool}
      />

      {/* Render committed texts with higher z-index for better click detection */}
      {texts.map((txt, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: txt.y,
            left: txt.x,
            fontSize: `${txt.fontSize}px`,
            color: txt.color,
            pointerEvents: "none",
            whiteSpace: "nowrap",
            zIndex: 1,
          }}
        >
          {txt.text}
        </div>
      ))}

      {/* Editable text box with higher z-index */}
      {textBox && (
        <div
          ref={textInputRef}
          contentEditable
          suppressContentEditableWarning={true}
          style={{
            position: "absolute",
            top: textBox.y,
            left: textBox.x,
            fontSize: `${textBox.fontSize}px`,
            color: color,
            border: "1px dashed gray",
            background: "rgba(255, 255, 255, 0.8)",
            padding: "4px",
            minWidth: "60px",
            minHeight: "20px",
            outline: "none",
            resize: textBox.index === undefined ? "both" : "none",
            overflow: "auto",
            textAlign: "left",
            direction: "ltr",
            cursor: isDragging ? "move" : "text",
            whiteSpace: "nowrap",
            zIndex: 2,
          }}
          onInput={(e) => {
            const text = e.currentTarget.textContent || "";
            setTextBox((prev) => ({ ...prev, text }));
          }}
          onMouseDown={handleMouseDownOnText}
          onCut={handleCut}
          onKeyDown={handleKeyDown}
        >
          {textBox.text}
        </div>
      )}
    </div>
  );
};

export default Canvas;
