import { useEffect, useState } from 'react';
import { getProtectedData } from '../../services/api';

export default function ProtectedHeadAdminPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getProtectedData('/api/head-admin/protected').then(setData).catch(console.error);
  }, []);

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
