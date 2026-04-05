import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  Lock, 
  CheckCircle2, 
  CreditCard, 
  ShieldCheck,
  Check,
  ChevronRight
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '@/src/lib/utils';

// --- Schemas ---
const signupSchema = z.object({
  name: z.string().min(3, 'Nome muito curto'),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Senhas não conferem",
  path: ["confirmPassword"],
});

const paymentSchema = z.object({
  cardName: z.string().min(3, 'Nome no cartão obrigatório'),
  cardNumber: z.string().regex(/^\d{16}$/, 'Número inválido (16 dígitos)'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Formato MM/AA'),
  cvv: z.string().regex(/^\d{3,4}$/, 'CVV inválido'),
});

type SignupData = z.infer<typeof signupSchema>;
type PaymentData = z.infer<typeof paymentSchema>;

// --- Components ---

const Logo = () => (
  <div className="flex flex-col items-center mb-8">
    <div className="relative w-16 h-16 mb-2">
      <svg viewBox="0 0 100 100" className="w-full h-full text-[#2D3E2D]">
        <path d="M50 10 C30 30 30 70 50 90 C70 70 70 30 50 10" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M35 40 Q50 50 65 40" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M35 60 Q50 70 65 60" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
    <h1 className="text-xl font-bold tracking-widest text-[#1a1a1a]">NADIA ESSADA</h1>
    <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase">Escola de Dança</p>
  </div>
);

export default function App() {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState<SignupData | null>(null);

  const signupForm = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
  });

  const paymentForm = useForm<PaymentData>({
    resolver: zodResolver(paymentSchema),
  });

  const onSignupSubmit = (data: SignupData) => {
    setUserData(data);
    setStep(2);
  };

  const onPaymentSubmit = (data: PaymentData) => {
    console.log('Payment data:', data);
    alert('Pagamento processado com sucesso! (Simulação)');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8">
          <Logo />

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wider">Criar Conta</h2>
                </div>

                <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
                  <div className="relative">
                    <input
                      {...signupForm.register('name')}
                      placeholder="Nome Completo"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
                    />
                    {signupForm.formState.errors.name && (
                      <p className="text-xs text-red-500 mt-1 ml-4">{signupForm.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      {...signupForm.register('email')}
                      placeholder="E-mail"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
                    />
                    {signupForm.formState.errors.email && (
                      <p className="text-xs text-red-500 mt-1 ml-4">{signupForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      {...signupForm.register('password')}
                      type="password"
                      placeholder="Senha"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
                    />
                    {signupForm.formState.errors.password && (
                      <p className="text-xs text-red-500 mt-1 ml-4">{signupForm.formState.errors.password.message}</p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      {...signupForm.register('confirmPassword')}
                      type="password"
                      placeholder="Confirmar Senha"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
                    />
                    {signupForm.formState.errors.confirmPassword && (
                      <p className="text-xs text-red-500 mt-1 ml-4">{signupForm.formState.errors.confirmPassword.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-xl transition-colors uppercase tracking-widest text-sm shadow-lg shadow-green-200"
                  >
                    Cadastrar e Continuar
                  </button>
                </form>

                <p className="text-center text-sm text-gray-500">
                  Já tem conta? <a href="#" className="text-gray-800 font-semibold underline">Faça Login.</a>
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center"
              >
                <div className="space-y-2">
                  <h2 className="text-xl font-black text-gray-900 leading-tight">
                    PARABÉNS, {userData?.name.split(' ')[0].toUpperCase()}! SEU CADASTRO FOI CONCLUÍDO.
                  </h2>
                  <p className="text-gray-500 text-sm">Adquira acesso total e comece a dançar hoje!</p>
                </div>

                <div className="bg-white border-4 border-[#4CAF50] rounded-2xl p-6 space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2">
                    <CheckCircle2 className="text-[#4CAF50] w-6 h-6" />
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-4xl font-black text-[#4CAF50]">R$ 39,90</span>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                      POR ACESSO PREMIUM ILIMITADO À APP
                    </p>
                  </div>

                  <ul className="text-left space-y-2 text-sm font-medium text-gray-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#4CAF50]" /> Acesso a todas as aulas
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#4CAF50]" /> Material exclusivo
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#4CAF50]" /> Certificado
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#4CAF50]" /> Acesso Vitalício
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => setStep(3)}
                  className="w-full py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-200"
                >
                  COMPRAR AGORA - R$ 39,90
                </button>

                <p className="text-xs text-gray-400 font-medium">Pagar com PIX ou Cartão</p>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wider">Confirme seu Pagamento</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[10px] font-bold text-gray-400 uppercase">
                  <div className="space-y-4">
                    <p className="text-gray-900 border-b border-gray-100 pb-1">Dados do Pedido</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Item:</span>
                        <span className="text-gray-800">Acesso Premium (1 Ano)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Preço:</span>
                        <span className="text-gray-800">R$ 39,90</span>
                      </div>
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-gray-900 mb-1">Total a Pagar:</p>
                        <p className="text-2xl font-black text-[#4CAF50]">R$ 39,90</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-gray-900 border-b border-gray-100 pb-1">Forma de Pagamento</p>
                    <div className="flex gap-2">
                      <div className="w-10 h-6 bg-gray-800 rounded flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-white" />
                      </div>
                      <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                        <div className="w-3 h-3 bg-gray-400 rotate-45" />
                      </div>
                    </div>
                    
                    <form onSubmit={paymentForm.handleSubmit(onPaymentSubmit)} className="space-y-2">
                      <div className="space-y-1">
                        <p className="text-[8px] text-gray-500">Nome no Cartão</p>
                        <input
                          {...paymentForm.register('cardName')}
                          placeholder="Nome no Cartão"
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] text-gray-500">Número do Cartão</p>
                        <input
                          {...paymentForm.register('cardNumber')}
                          placeholder="0000 0000 0000 0000"
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <p className="text-[8px] text-gray-500">Validade (MM/AA)</p>
                          <input
                            {...paymentForm.register('expiry')}
                            placeholder="MM/AA"
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <p className="text-[8px] text-gray-500">CVV</p>
                          <input
                            {...paymentForm.register('cvv')}
                            placeholder="CVV"
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-4 py-4 bg-[#2D3E2D] hover:bg-[#1e2a1e] text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 text-xs uppercase tracking-widest"
                      >
                        <ShieldCheck className="w-4 h-4" /> Finalizar Compra Segura
                      </button>
                    </form>
                  </div>
                </div>

                <p className="text-[8px] text-center text-gray-400 uppercase font-bold">
                  Processamento seguro via [Nome do Gateway]
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
