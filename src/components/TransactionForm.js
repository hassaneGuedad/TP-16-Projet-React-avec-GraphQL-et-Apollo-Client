import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionForm = () => {
    const [montant, setMontant] = useState('');
    const [type, setType] = useState('DEPOT');
    const [compteId, setCompteId] = useState('');

    const { data: comptesData } = useQuery(GET_ALL_COMPTES);

    const [addTransaction] = useMutation(ADD_TRANSACTION, {
        refetchQueries: [
            { query: GET_ALL_TRANSACTIONS },
            { query: GET_ALL_COMPTES } // Update account balances
        ]
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!compteId) {
            alert("Veuillez sélectionner un compte")
            return;
        }

        try {
            await addTransaction({
                variables: {
                    transactionRequest: {
                        montant: parseFloat(montant),
                        type,
                        compteId
                    },
                },
            });
            setMontant('');
            setType('DEPOT');
            // Keep selected account or reset? Keeping it is usually better UX
        } catch (error) {
            console.error('Erreur lors de l\'ajout de la transaction :', error);
        }
    };

    return (
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Ajouter une Transaction</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Compte Cible
                    </label>
                    <select
                        value={compteId}
                        onChange={(e) => setCompteId(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Sélectionnez un compte</option>
                        {comptesData && comptesData.allComptes.map(c => (
                            <option key={c.id} value={c.id}>ID: {c.id} - {c.type} ({c.solde}€)</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Montant
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        value={montant}
                        onChange={(e) => setMontant(e.target.value)}
                        required
                        placeholder="Montant de la transaction"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Type de Transaction
                    </label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="DEPOT">Dépôt</option>
                        <option value="RETRAIT">Retrait</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 transition duration-200"
                >
                    Valider la transaction
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;
