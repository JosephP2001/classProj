import { useState } from "react";


export default function AddModal({ isOpen, onClose, onSave }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleSave = () => {
    if (name && age) {
      onSave({ name, age: parseInt(age) });
      setName('');
      setAge('');
      onClose();
    }
  };

  const handleCancel = () => {
    setName('');
    setAge('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '4px',
        minWidth: '300px'
      }}>
        <h3>Add New Entry</h3>
        <div>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br /><br />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <br /><br />
          <button onClick={handleSave}>SAVE</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

