import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Loader2, ArrowLeft, Chrome } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    // Auto redirect if already logged in
    const localAdmin = localStorage.getItem('isAdmin') === 'true';
    if (localAdmin || auth.currentUser) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (username === "dualveiculos2026" && password === "dualpetrolina") {
       localStorage.setItem('isAdmin', 'true');
       toast.success("Login realizado!", { id: 'auth-toast' });
       navigate('/admin/dashboard');
    } else {
      toast.error("Credenciais inválidas.", { id: 'auth-toast' });
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      localStorage.setItem('isAdmin', 'true');
      toast.success("Login com Google realizado!", { id: 'auth-toast' });
      navigate('/admin/dashboard');
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        toast.error("O login foi cancelado.", { id: 'auth-toast' });
      } else {
        console.error(error);
        toast.error("Erro ao entrar com Google.", { id: 'auth-toast' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-600 mb-8 font-bold transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Voltar para o site
        </Link>
        <div className="bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-brand-600"></div>
          
          <div className="text-center mb-10">
            <div className="bg-brand-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-3">
              <Lock className="w-10 h-10 text-brand-600" />
            </div>
            <h1 className="text-3xl font-bold font-display text-gray-900 tracking-tight">Painel Admin</h1>
            <p className="text-gray-500 font-medium mt-2">Acesso restrito para funcionários</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Usuário</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  required
                  placeholder="Usuário"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  required
                  placeholder="Senha"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-brand-900 text-white font-bold rounded-2xl hover:bg-brand-800 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Entrar com Senha"}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
              <span className="bg-white px-4 text-gray-400 italic">Recomendado</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-5 bg-white border-2 border-gray-100 text-gray-900 font-bold rounded-2xl hover:bg-gray-50 hover:border-brand-600 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <Chrome className="w-5 h-5 text-brand-600" />
            Entrar com Google
          </button>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              O acesso via Google garante as permissões do banco de dados.<br/>
              Petrolina - PE
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
