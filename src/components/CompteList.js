import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CompteList = () => {
    const { loading, error, data } = useQuery(GET_ALL_COMPTES);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error.message}</p>;

    return (
        <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Liste des Comptes</h2>
            <div className="space-y-4">
                {data.allComptes.map((compte) => (
                    <div key={compte.id} className="border-b pb-4 last:border-b-0">
                        <p className="text-gray-700"><span className="font-semibold">ID:</span> {compte.id}</p>
                        <p className="text-gray-700"><span className="font-semibold">Solde:</span> {compte.solde}€</p>
                        <p className="text-gray-700"><span className="font-semibold">Date de création:</span> {new Date(compte.dateCreation).toLocaleDateString()}</p>
                        <p className="text-gray-700"><span className="font-semibold">Type:</span> {compte.type}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CompteList;
