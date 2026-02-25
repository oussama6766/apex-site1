import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Settings as SettingsIcon, Save } from 'lucide-react';

function Settings() {
    const [settings, setSettings] = useState({ timetable_url: '', site_title: 'المنصة التعليمية' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    async function fetchSettings() {
        try {
            const { data, error } = await supabase.from('settings').select('*').limit(1).single();
            if (error && error.code !== 'PGRST116') throw error;
            if (data) setSettings(data);
        } catch (error) {
            console.error('Error fetching settings:', error.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        try {
            if (settings.id) {
                const { error } = await supabase.from('settings').update(settings).eq('id', settings.id);
                if (error) throw error;
            } else {
                const { error } = await supabase.from('settings').insert([settings]);
                if (error) throw error;
            }
            alert('Paramètres enregistrés avec succès');
            fetchSettings();
        } catch (error) {
            console.error('Error saving settings:', error.message);
            alert('Erreur lors de l\'enregistrement');
        } finally {
            setSaving(false);
        }
    }

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="loading-spinner"></div>
            <p className="text-slate-500 text-xs font-bold tracking-widest uppercase animate-pulse">Chargement...</p>
        </div>
    );

    return (
        <div className="space-y-8 max-w-2xl mx-auto animate-in fade-in duration-700">
            <div className="glass-panel p-8 rounded-3xl border border-white/5 flex items-center gap-6 shadow-2xl shadow-black relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <SettingsIcon className="w-32 h-32" />
                </div>
                <div className="w-14 h-14 bg-primary-600/20 border border-primary-600/30 rounded-2xl flex items-center justify-center text-primary-500 relative z-10">
                    <SettingsIcon className="w-7 h-7" />
                </div>
                <div className="relative z-10">
                    <h1 className="text-2xl font-bold text-white font-serif uppercase tracking-tight">Paramètres <span className="text-primary-600">Généraux</span></h1>
                    <p className="text-xs text-slate-500 font-bold tracking-widest uppercase mt-1">Configurez les infos de base du site</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="glass-panel p-10 rounded-3xl border border-white/5 shadow-xl shadow-black space-y-8">
                <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 px-1">Titre de la plateforme</label>
                    <input
                        type="text"
                        required
                        value={settings.site_title || ''}
                        onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
                        className="w-full bg-white/5 rounded-2xl border border-white/5 px-6 py-4 text-white focus:border-primary-600 focus:ring-4 focus:ring-primary-600/10 outline-none transition-all placeholder:text-slate-600 font-medium"
                        placeholder="Ex: Platform APEX"
                    />
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 px-1">Lien de l'Emploi du Temps (URL)</label>
                    <input
                        type="url"
                        value={settings.timetable_url || ''}
                        onChange={(e) => setSettings({ ...settings, timetable_url: e.target.value })}
                        className="w-full bg-white/5 rounded-2xl border border-white/5 px-6 py-4 text-white focus:border-primary-600 focus:ring-4 focus:ring-primary-600/10 outline-none transition-all placeholder:text-slate-600 font-medium text-left"
                        placeholder="https://example.com/emploi.pdf"
                    />
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-pulse"></span>
                        Ce lien sera visible pour les étudiants sur la page d'accueil.
                    </p>
                </div>

                <div className="pt-6 border-t border-white/5">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-3 bg-primary-600 text-white px-8 py-4 rounded-2xl hover:bg-red-700 transition-all shadow-lg shadow-red-900/20 disabled:opacity-50 disabled:cursor-not-allowed w-full justify-center font-bold uppercase tracking-widest"
                    >
                        <Save className="w-5 h-5" />
                        <span>{saving ? 'Enregistrement...' : 'Sauvegarder les modifications'}</span>
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Settings;
