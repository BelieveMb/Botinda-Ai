// src/pages/AboutScreen.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-[#002D6B] text-white px-4 py-3 flex justify-between items-center shadow-md">
        <button onClick={() => navigate(-1)} className="text-xl">←</button>
        <h1 className="text-lg font-semibold">À propos</h1>
        <div className="w-8"></div> {/* Espace pour équilibrer */}
      </header>

      <main className="px-4 pt-6">

        {/* Logo & Titre */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <span className="text-4xl text-white">B</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">BoTinda AI</h2>
          <p className="text-gray-600 mt-1">To Tinda, To Track, To Gérer</p>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h3 className="font-bold text-lg text-gray-800 mb-3">Notre mission</h3>
          <p className="text-gray-700 leading-relaxed">
            BoTinda AI aide les vendeurs en ligne en Afrique à <strong>gagner du temps</strong>, 
            <strong>ne rien oublier</strong>, et <strong>vendre plus</strong> sans stress.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            Fini les commandes perdues dans WhatsApp. Avec BoTinda, chaque client est suivi, 
            chaque paiement rappelé, et chaque journée résumée en un clin d’œil.
          </p>
        </div>

        {/* Fonctionnalités clés */}
        <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
          <h3 className="font-bold text-lg text-gray-800 mb-4">Ce que BoTinda fait pour vous</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">✅</span>
              <span className='text-[#002D6B] font-medium'>Enregistrement rapide des commandes (même depuis WhatsApp)</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">💬</span>
              <span  className='text-[#002D6B] font-medium'>Envoi automatique de messages de confirmation</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">🤖</span>
              <span  className='text-[#002D6B] font-medium'>Relances intelligentes avec l’IA si le paiement tarde</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-2">📊</span>
              <span  className='text-[#002D6B] font-medium'>Rapport quotidien à 19h : ventes, montants, statuts</span>
            </li>
          </ul>
        </div>

        {/* Valeur ajoutée */}
        <div className="bg-gradient-to-r from-blue-600 to-orange-500 rounded-xl p-5 mb-6 text-white">
          <h3 className="font-bold text-lg mb-2">Pourquoi les vendeurs nous aiment ?</h3>
          <p className="opacity-90">
            Parce que BoTinda est conçu <strong>par des Africains, pour les Africains</strong>.  
            Pas besoin d’ordinateur, pas de formation. Juste un lien, un smartphone, et c’est parti.
          </p>
        </div>

        {/* Bouton retour */}
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full bg-[#002D6B] hover:bg-[#002250] text-white font-medium py-3 px-4 rounded-xl shadow"
        >
          Retour au tableau de bord
        </button>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>© 2025 BoTinda AI • Tous droits réservés</p>
          <p className="mt-1">Kinshasa, République Démocratique du Congo</p>
        </div>
      </main>
    </div>
  );
}