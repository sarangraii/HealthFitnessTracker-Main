import React, { useState } from 'react';
import toast from 'react-hot-toast';

const WaterLogModal = ({ isOpen, onClose, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  // Quick add options in liters
  const quickAddOptions = [0.25, 0.5, 1.0, 1.5];

  const handleQuickAdd = (value) => {
    setAmount(value.toString());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      await onSuccess(parseFloat(amount));
      setAmount('');
      onClose();
    } catch (error) {
      console.error('Error logging water:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-fadeIn">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Log Water Intake</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Water Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-5xl">
              💧
            </div>
          </div>

          {/* Quick Add Buttons */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Quick Add
            </label>
            <div className="grid grid-cols-4 gap-2">
              {quickAddOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleQuickAdd(option)}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    amount === option.toString()
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option}L
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount Input */}
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Or Enter Custom Amount (Liters)
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.1"
              min="0.1"
              max="10"
              placeholder="0.0"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>

          {/* Info Text */}
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-sm text-blue-900">
              💡 <strong>Tip:</strong> Aim for 2-3 liters of water per day for optimal hydration.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !amount}
              className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging...
                </span>
              ) : (
                'Log Water'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WaterLogModal;

// import React, { useState } from 'react';
// import toast from 'react-hot-toast';

// const WaterLogModal = ({ isOpen, onClose, onSuccess }) => {
//   const [amount, setAmount] = useState('');
//   const [loading, setLoading] = useState(false);

//   // Quick add options in liters
//   const quickAddOptions = [0.25, 0.5, 1.0, 1.5];

//   const handleQuickAdd = (value) => {
//     setAmount(value.toString());
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!amount || parseFloat(amount) <= 0) {
//       toast.error('Please enter a valid amount');
//       return;
//     }

//     setLoading(true);
//     try {
//       await onSuccess(parseFloat(amount));
//       setAmount('');
//       onClose();
//     } catch (error) {
//       console.error('Error logging water:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-fadeIn border border-gray-100">
//         <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-3xl blur opacity-10"></div>
        
//         <div className="relative">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
//               Log Water Intake
//             </h2>
//             <button
//               onClick={onClose}
//               className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl p-2 transition-all transform hover:scale-110"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Water Icon */}
//             <div className="flex justify-center">
//               <div className="relative">
//                 <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
//                 <div className="relative w-24 h-24 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center text-6xl shadow-xl border-4 border-white">
//                   💧
//                 </div>
//               </div>
//             </div>

//             {/* Quick Add Buttons */}
//             <div>
//               <label className="block text-sm font-bold text-gray-900 mb-3 flex items-center">
//                 <span className="mr-2">⚡</span>
//                 Quick Add
//               </label>
//               <div className="grid grid-cols-4 gap-3">
//                 {quickAddOptions.map((option) => (
//                   <button
//                     key={option}
//                     type="button"
//                     onClick={() => handleQuickAdd(option)}
//                     className={`relative py-4 px-4 rounded-xl font-bold transition-all transform hover:scale-110 shadow-md ${
//                       amount === option.toString()
//                         ? 'text-white shadow-xl'
//                         : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300'
//                     }`}
//                   >
//                     {amount === option.toString() && (
//                       <>
//                         <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl"></div>
//                         <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-xl blur opacity-50"></div>
//                       </>
//                     )}
//                     <span className="relative">{option}L</span>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Custom Amount Input */}
//             <div className="relative group">
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
//               <div className="relative">
//                 <label htmlFor="amount" className="block text-sm font-bold text-gray-900 mb-3 flex items-center">
//                   <span className="mr-2">✏️</span>
//                   Or Enter Custom Amount (Liters)
//                 </label>
//                 <input
//                   type="number"
//                   id="amount"
//                   value={amount}
//                   onChange={(e) => setAmount(e.target.value)}
//                   step="0.1"
//                   min="0.1"
//                   max="10"
//                   placeholder="0.0"
//                   className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-bold bg-white/80 backdrop-blur shadow-sm hover:shadow-md transition-all"
//                 />
//               </div>
//             </div>

//             {/* Info Text */}
//             <div className="relative group">
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity"></div>
//               <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border-2 border-blue-200 shadow-md">
//                 <p className="text-sm text-blue-900 font-medium">
//                   💡 <strong>Tip:</strong> Aim for 2-3 liters of water per day for optimal hydration.
//                 </p>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex space-x-4">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={loading || !amount}
//                 className="relative flex-1 px-6 py-4 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none overflow-hidden group"
//               >
//                 <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-600"></div>
//                 <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                 <span className="relative text-white">
//                   {loading ? (
//                     <span className="flex items-center justify-center">
//                       <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                       </svg>
//                       Logging...
//                     </span>
//                   ) : (
//                     'Log Water'
//                   )}
//                 </span>
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WaterLogModal;