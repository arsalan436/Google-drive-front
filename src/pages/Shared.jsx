import { useState } from "react";
import Body from "../components/Body";
import Toolbar from "../components/Toolbar";

function Shared() {
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("name");

  const files = [
    { id: 1, name: "SharedDoc.pdf", type: "pdf" },
    { id: 2, name: "SharedPhoto.png", type: "image" },
  ];

  return (
    <Body>
      {/* Toolbar with limited actions */}
      <Toolbar
        view={view}
        setView={setView}
        sort={sort}
        setSort={setSort}
        limited // 👈 custom prop to show only Sort & Grid/List
      />

      <div
        className={`mt-4 grid ${
          view === "grid" ? "grid-cols-3 gap-4" : "grid-cols-1 gap-2"
        }`}
      >
        {files.map((file) => (
          <div
            key={file.id}
            className="p-3 bg-white shadow rounded cursor-pointer hover:bg-gray-100"
          >
            📄 {file.name}
          </div>
        ))}
      </div>
    </Body>
  );
}

export default Shared;
