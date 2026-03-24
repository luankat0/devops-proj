import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function App() {
    const [alunos, setAlunos] = useState([]);
    const [form, setForm] = useState({ nome: '', matricula: '', curso: '' });

    useEffect(() => {
        fetchAlunos();
    }, []);

    const fetchAlunos = async () => {
        const res = await axios.get(`${API_URL}/alunos`);
        setAlunos(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post(`${API_URL}/alunos`, form);
        setForm({ nome: '', matricula: '', curso: '' });
        fetchAlunos();
    };

    const handleDelete = async (id) => {
        await axios.delete(`${API_URL}/alunos/${id}`);
        fetchAlunos();
    };

    return (
        <div className='min-h-screen bg-gray-50 p-8 font-sans text-gray-800'>
            <div className='max-w-4xl mx-auto'>
                <h1 className='text-3xl font-bold text-gray-900 mb-8'>Gestão de Alunos</h1>

                {/* Formulário */}
                <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8'>
                    <form onSubmit={handleSubmit} className='flex gap-4'>
                        <input
                            type='text' placeholder='Nome Completo' required
                            className='flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                            value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        />
                        <input
                            type='text' placeholder='Matrícula' required
                            className='w-40 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                            value={form.matricula} onChange={(e) => setForm({ ...form, matricula: e.target.value })}
                        />
                        <input
                            type='text' placeholder='Curso' required
                            className='w-48 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                            value={form.curso} onChange={(e) => setForm({ ...form, curso: e.target.value })}
                        />
                        <button type='submit' className='px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition'>
                            Cadastrar
                        </button>
                    </form>
                </div>

                {/* Tabela */}
                <div className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
                    <table className='w-full text-left'>
                        <thead className='w-full text-left'>
                            <tr>
                                <th className='px-6 py-4 font-semibold text-gray-600'>Nome</th>
                                <th className='px-6 py-4 font-semibold text-gray-600'>Matrícula</th>
                                <th className='px-6 py-4 font-semibold text-gray-600'>Curso</th>
                                <th className='px-6 py-4 font-semibold text-gray-600 text-right'>Ações</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-50'>
                            {alunos.map((aluno) => {
                                <tr key={aluno.id} className='hover:bg-gray-50/50 transition'>
                                    <td className='px-6 py-4'>{aluno.nome}</td>
                                    <td className='px-6 py-4 text-gray-500'>{aluno.matricula}</td>
                                    <td className='px-6 py-4'><span className='px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm'>{aluno.curso}</span></td>
                                    <td className='px-6 py-4 text-right'>
                                        <button onClick={() => handleDelete(aluno.id)} className='text-red-500 hover:text-red-700 font-medium'>Excluir</button>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}

export default App;