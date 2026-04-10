import React, { useState, useEffect, useCallback } from 'react';
import { collection, doc, query, where, getDocs, onSnapshot, setDoc, updateDoc, deleteDoc, runTransaction, writeBatch, Timestamp, limit, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export interface FolderEntity {
  id: string;
  name: string;
  createdAt: Timestamp;
  status: string;
  metadata: Record<string, any>;
  isActive: boolean;
  referenceId?: string;
}

export default function FolderManager() {
  const [data, setData] = useState<FolderEntity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      // Inline Firestore query
      const q = query(
        collection(db, 'folders'), 
        where('isActive', '==', true),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      
      const querySnapshot = await getDocs(q);
      const items: FolderEntity[] = [];
      querySnapshot.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() } as FolderEntity);
      });
      setData(items);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleUpdate = async (id: string, newStatus: string) => {
    try {
      const docRef = doc(db, 'folders', id);
      await updateDoc(docRef, { status: newStatus });
      await fetchItems(); // Refresh
    } catch (err) {
      console.error('Failed to update: ', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'folders', id));
      setData(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error('Failed to delete: ', err);
    }
  };
  
  const handleCreate = async () => {
    try {
      const newRef = doc(collection(db, 'folders'));
      await setDoc(newRef, {
        name: 'New Folder',
        createdAt: Timestamp.now(),
        status: 'draft',
        metadata: {},
        isActive: true
      });
      await fetchItems();
    } catch(err) {
      console.error('Failed to create: ', err);
    }
  };

  const handleBatchUpdate = async () => {
     try {
       const batch = writeBatch(db);
       data.forEach(item => {
          const r = doc(db, 'folders', item.id);
          batch.update(r, { metadata: { batched: true } });
       });
       await batch.commit();
       await fetchItems();
     } catch (e) {
       console.error("Batch failed", e);
     }
  };

  if (loading) return <div>Loading Folder...</div>;
  if (error) return <div>Error loading Folder: {error}</div>;

  return (
    <div className='folder-container'>
      <h2>Folder Management Dashboard</h2>
      <button onClick={handleCreate}>Create New Folder</button>
      <button onClick={handleBatchUpdate}>Update All (Batch)</button>
      
      <div className='list'>
        {data.length === 0 ? (
           <p>No folders found.</p>
        ) : (
          data.map(item => (
            <div key={item.id} className='folder-card'>
              <h3>{item.name}</h3>
              <p>Status: {item.status}</p>
              <p>ID: {item.id}</p>
              <button onClick={() => handleUpdate(item.id, 'archived')}>Archive</button>
              <button onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
