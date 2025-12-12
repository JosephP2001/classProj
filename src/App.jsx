import { useState } from "react";
import Pagination from "./Pagination";
import SearchBar from "./SearchBar";
import Table from "./Table";
import AddModal from "./AddModal";




export default function App() {
  const [data, setData] = useState([
    { id: 1, name: 'Joey', age: 25 },
    { id: 2, name: 'Alex', age: 30 },
    { id: 3, name: 'Joseph', age: 35 },

  ]);
  const [selected, setSelected] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  const filteredData = data.filter(row =>
    row.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  const handleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (checked) => {
    setSelected(checked ? paginatedData.map(row => row.id) : []);
  };

  const handleAdd = (newEntry) => {
    const newId = Math.max(...data.map(d => d.id), 0) + 1;
    setData([...data, { id: newId, ...newEntry }]);
  };

  const handleDelete = () => {
    setData(data.filter(row => !selected.includes(row.id)));
    setSelected([]);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div>
      <SearchBar onSearch={setSearchTerm} />
      <br />
      <Table
        data={paginatedData}
        selected={selected}
        onSelect={handleSelect}
        onSelectAll={handleSelectAll}
      />
      <br />
      <button onClick={() => setIsModalOpen(true)}>Add</button>
      <button onClick={handleDelete} disabled={selected.length === 0}>Delete</button>
      <br /><br />
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      <AddModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAdd}
      />
    </div>
  );
}