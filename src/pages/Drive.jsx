import { useState } from "react";
import Body from "../components/Body";
import Toolbar from "../components/Toolbar";
import ContextMenu from "../components/ContextMenu.jsx";

function Drive() {
  const [view, setView] = useState("grid"); // grid or list
  const [sort, setSort] = useState("name"); // sort option
  const [contextMenu, setContextMenu] = useState(null);

  const files = [
    { id: 1, name: "Document.pdf", type: "pdf" },
    { id: 2, name: "Photo.jpg", type: "image" },
    { id: 3, name: "Video.mp4", type: "video" },
  ];

  // handle right click
  const handleContextMenu = (e, file) => {
    e.preventDefault();
    setContextMenu({
      x: e.pageX,
      y: e.pageY,
      file,
    });
  };

  return (
    <Body>
      {/* Toolbar only visible in My Drive */}
      <Toolbar
        view={view}
        setView={setView}
        sort={sort}
        setSort={setSort}
      />

      {/* File list/grid */}
      <div
        className={`mt-4 grid ${
          view === "grid" ? "grid-cols-3 gap-4" : "grid-cols-1 gap-2"
        }`}
      >
        {files.map((file) => (
          <div
            key={file.id}
            onContextMenu={(e) => handleContextMenu(e, file)}
            className="p-3 bg-white shadow rounded cursor-pointer hover:bg-gray-100"
          >
            📄 {file.name}
          </div>
        ))}
      </div>

      {/* Right-click Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          file={contextMenu.file}
          onClose={() => setContextMenu(null)}
        />
      )}
    </Body>
  );
}

export default Drive;
