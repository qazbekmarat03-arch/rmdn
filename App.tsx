import React, { useState, useEffect } from 'react';
import { Moon, BookOpen, CheckCircle, Heart, PenTool, Sun, Sunrise, Sunset, Star, ChevronLeft, ChevronRight, Trophy, Plus, Trash2, Calendar, X } from 'lucide-react';

const TOTAL_DAYS = 30;

// 30 күнге арналған сауапты істер тізімі (мысал ретінде)
const DAILY_DEEDS = [
  "Бүгін ата-анаңызға немесе жақыныңызға жылы сөз айтыңыз.",
  "Бір адамға болса да күлімсіреп қараңыз (ол да садақа).",
  "Мешітке немесе мұқтаж жанға шамаңыз келгенше садақа беріңіз.",
  "Бүгін ешкімді ғайбаттамауға тырысыңыз.",
  "Ауыз ашарға бір адамды қонаққа шақырыңыз немесе тамақ беріңіз.",
  "Құраннан бұрын білмеген бір қысқа сүре немесе аят жаттаңыз.",
  "Көршіңізбен амандасып, халін сұраңыз.",
  "Телефонды азырақ қолданып, зікір етуге уақыт бөліңіз.",
  "Біреуді ренжіткен болсаңыз, бүгін кешірім сұраңыз.",
  "Бүгін суды ысырап қылмай, үнемдеп қолданыңыз.",
  "Үйдегі ескі заттарды тазалап, керек емесін мұқтаждарға беріңіз.",
  "Пайғамбарымызға (с.ғ.с) кемінде 100 рет салауат айтыңыз.",
  "Бір мұсылман бауырыңыз үшін сыртынан дұға етіңіз.",
  "Құстарға немесе көше жануарларына су/тамақ беріңіз.",
  "Бүгін ашуланбауға уәде беріңіз.",
  "Таң намазынан кейін күн шыққанша зікір етіп отырыңыз.",
  "Отбасыңызбен бірге отырып ислами кітап оқыңыз.",
  "Бүгін өтірік айтпауға қатты мән беріңіз.",
  "Ауруханадағы немесе үйде жатқан науқастың халін сұраңыз.",
  "Жетімдерге немесе көп балалы отбасына көмек көрсетіңіз.",
  "Жұма күніне ғұсыл алып, хош иіс себініп дайындалыңыз.",
  "Бүгін тіліңізді бос сөзден тыйыңыз.",
  "Аллаға шүкіршілік ретінде 2 ракағат нәпіл намаз оқыңыз.",
  "Дін туралы біліміңізді арттыратын бір дәріс тыңдаңыз.",
  "Досыңызға сыйлық жасаңыз (кішкентай болса да).",
  "Бүгін қоғамдық көлікте үлкенге орын беріңіз.",
  "Ифтар дайындауға көмектесіңіз.",
  "Түннің бір бөлігінде тұрып, тәһәжжуд оқыңыз.",
  "Қадір түнін іздеп, құлшылықты арттырыңыз.",
  "Айт мерекесіне дайындалып, балаларды қуантыңыз."
];

export default function App() {
  const [currentDay, setCurrentDay] = useState(1);
  const [showOverview, setShowOverview] = useState(false); // State for monthly overview modal
  const [newTaskInput, setNewTaskInput] = useState(""); // State for new custom task input
  
  // State for tracking data for all days
  const [trackerData, setTrackerData] = useState(() => {
    const saved = localStorage.getItem('ramadanTrackerData');
    if (saved) return JSON.parse(saved);
    
    // Initialize empty data structure
    const initialData = {};
    for (let i = 1; i <= TOTAL_DAYS; i++) {
      initialData[i] = {
        prayers: {
          fajr: false,
          dhuhr: false,
          asr: false,
          maghrib: false,
          isha: false,
          taraweeh: false
        },
        fasting: false,
        quranPages: 0,
        deedDone: false,
        notes: "",
        customTasks: [] // Array to store custom user tasks
      };
    }
    return initialData;
  });

  useEffect(() => {
    localStorage.setItem('ramadanTrackerData', JSON.stringify(trackerData));
  }, [trackerData]);

  // --- Actions ---

  const togglePrayer = (prayer) => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        prayers: {
          ...prev[currentDay].prayers,
          [prayer]: !prev[currentDay].prayers[prayer]
        }
      }
    }));
  };

  const toggleFasting = () => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        fasting: !prev[currentDay].fasting
      }
    }));
  };

  const toggleDeed = () => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        deedDone: !prev[currentDay].deedDone
      }
    }));
  };

  const handleQuranChange = (e) => {
    const pages = parseInt(e.target.value) || 0;
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        quranPages: pages
      }
    }));
  };

  const handleNotesChange = (e) => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        notes: e.target.value
      }
    }));
  };

  // --- Custom Tasks Logic ---

  const addCustomTask = () => {
    if (!newTaskInput.trim()) return;
    const newTask = {
      id: Date.now(),
      text: newTaskInput,
      completed: false
    };

    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        customTasks: [...(prev[currentDay].customTasks || []), newTask]
      }
    }));
    setNewTaskInput("");
  };

  const toggleCustomTask = (taskId) => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        customTasks: prev[currentDay].customTasks.map(task => 
          task.id === taskId ? { ...task, completed: !task.completed } : task
        )
      }
    }));
  };

  const deleteCustomTask = (taskId) => {
    setTrackerData(prev => ({
      ...prev,
      [currentDay]: {
        ...prev[currentDay],
        customTasks: prev[currentDay].customTasks.filter(task => task.id !== taskId)
      }
    }));
  };

  // --- Progress Calculations ---

  const calculateDailyProgress = (dayData) => {
    if (!dayData) return 0;
    let score = 0;
    const customTasks = dayData.customTasks || [];
    // Base points: 6 prayers + 1 fasting + 1 deed = 8
    const baseTotal = 8;
    // Total possible points includes custom tasks count
    const totalPoints = baseTotal + customTasks.length;
    
    if (dayData.fasting) score += 1;
    if (dayData.deedDone) score += 1;
    Object.values(dayData.prayers).forEach(p => { if(p) score += 1 });
    customTasks.forEach(t => { if(t.completed) score += 1 });
    
    return totalPoints === 0 ? 0 : Math.round((score / totalPoints) * 100);
  };

  const calculateTotalProgress = () => {
    let totalScore = 0;
    Object.values(trackerData).forEach(day => {
      totalScore += calculateDailyProgress(day);
    });
    return Math.round(totalScore / TOTAL_DAYS);
  };

  const currentData = trackerData[currentDay];
  const progress = calculateDailyProgress(currentData);
  const totalProgress = calculateTotalProgress();

  return (
    <div className="min-h-screen bg-emerald-50 text-slate-800 font-sans pb-10">
      {/* Header */}
      <div className="bg-emerald-600 text-white p-6 rounded-b-3xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
          <Moon size={200} />
        </div>
        
        <div className="max-w-md mx-auto relative z-10">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Moon className="fill-current" size={24} />
              Рамазан Трекері
            </h1>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowOverview(true)}
                className="bg-emerald-700/80 p-2 rounded-full hover:bg-emerald-700 transition"
                title="Айлық есеп"
              >
                <Calendar size={20} />
              </button>
              <div className="flex items-center gap-2 bg-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                <Trophy size={16} className="text-yellow-300" />
                <span>{totalProgress}%</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center bg-emerald-700/50 p-2 rounded-xl backdrop-blur-sm">
             <button 
                onClick={() => setCurrentDay(d => Math.max(1, d - 1))}
                className="p-2 hover:bg-emerald-600 rounded-lg transition"
                disabled={currentDay === 1}
             >
               <ChevronLeft />
             </button>
             <div className="text-center">
               <span className="text-xs uppercase tracking-wider opacity-80">Қасиетті ай</span>
               <div className="text-xl font-bold">{currentDay}-ші Күн</div>
             </div>
             <button 
                onClick={() => setCurrentDay(d => Math.min(30, d + 1))}
                className="p-2 hover:bg-emerald-600 rounded-lg transition"
                disabled={currentDay === 30}
             >
               <ChevronRight />
             </button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-6 space-y-6">
        
        {/* Fasting Toggle */}
        <div 
          onClick={toggleFasting}
          className={`p-4 rounded-2xl shadow-sm border-2 transition-all cursor-pointer flex items-center justify-between ${
            currentData.fasting 
              ? 'bg-emerald-100 border-emerald-500 text-emerald-800' 
              : 'bg-white border-transparent hover:border-emerald-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${currentData.fasting ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
              <Sun size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Ораза ұстау</h3>
              <p className="text-xs opacity-70">{currentData.fasting ? 'Ниетіңіз қабыл болсын!' : 'Бүгін ораза тұттыңыз ба?'}</p>
            </div>
          </div>
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
            currentData.fasting ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'
          }`}>
            {currentData.fasting && <CheckCircle size={16} className="text-white" />}
          </div>
        </div>

        {/* Prayers Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <Sunrise size={20} className="text-emerald-600" />
            Намаз уақыттары
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'fajr', label: 'Таң', icon: Sunrise },
              { id: 'dhuhr', label: 'Бесін', icon: Sun },
              { id: 'asr', label: 'Екінті', icon: Sun },
              { id: 'maghrib', label: 'Ақшам', icon: Sunset },
              { id: 'isha', label: 'Құптан', icon: Moon },
              { id: 'taraweeh', label: 'Тарауих', icon: Star },
            ].map((prayer) => (
              <button
                key={prayer.id}
                onClick={() => togglePrayer(prayer.id)}
                className={`p-3 rounded-xl flex items-center justify-between transition-all ${
                  currentData.prayers[prayer.id]
                    ? 'bg-emerald-500 text-white shadow-emerald-200 shadow-md'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="font-medium flex items-center gap-2">
                  <prayer.icon size={16} />
                  {prayer.label}
                </span>
                {currentData.prayers[prayer.id] && <CheckCircle size={16} />}
              </button>
            ))}
          </div>
        </div>

        {/* Quran Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <BookOpen size={20} className="text-emerald-600" />
            Құран оқу
          </h3>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Оқылған беттер:</span>
              <span className="font-bold text-emerald-600 text-lg">{currentData.quranPages}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={currentData.quranPages} 
              onChange={handleQuranChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex gap-2">
               <button onClick={() => handleQuranChange({target: {value: currentData.quranPages + 1}})} className="flex-1 bg-emerald-50 text-emerald-700 py-2 rounded-lg text-sm font-medium hover:bg-emerald-100 transition">
                 +1 Бет
               </button>
               <button onClick={() => handleQuranChange({target: {value: currentData.quranPages + 10}})} className="flex-1 bg-emerald-50 text-emerald-700 py-2 rounded-lg text-sm font-medium hover:bg-emerald-100 transition">
                 +10 Бет
               </button>
            </div>
          </div>
        </div>

        {/* Custom Tasks (Challenger) Section - NEW */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-indigo-100">
          <h3 className="font-bold text-indigo-800 mb-3 flex items-center gap-2">
            <Trophy size={20} className="text-indigo-600" />
            Менің мақсаттарым (Челленджер)
          </h3>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newTaskInput}
              onChange={(e) => setNewTaskInput(e.target.value)}
              placeholder="Мысалы: 30 минут кітап оқу"
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              onKeyPress={(e) => e.key === 'Enter' && addCustomTask()}
            />
            <button 
              onClick={addCustomTask}
              className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="space-y-2">
            {(!currentData.customTasks || currentData.customTasks.length === 0) && (
              <p className="text-gray-400 text-sm text-center italic py-2">Бүгінге қосымша тапсырмалар жоқ</p>
            )}
            {currentData.customTasks && currentData.customTasks.map(task => (
              <div key={task.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg group">
                <div 
                  onClick={() => toggleCustomTask(task.id)}
                  className={`w-5 h-5 rounded border cursor-pointer flex items-center justify-center transition-colors ${
                    task.completed ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300 bg-white'
                  }`}
                >
                  {task.completed && <CheckCircle size={14} className="text-white" />}
                </div>
                <span className={`flex-1 text-sm ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                  {task.text}
                </span>
                <button 
                  onClick={() => deleteCustomTask(task.id)}
                  className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Good Deed Section */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 shadow-sm border border-amber-100">
          <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
            <Heart size={20} className="text-amber-600 fill-amber-600" />
            Күннің сауапты ісі
          </h3>
          <p className="text-amber-900/80 text-sm mb-4 italic">
            "{DAILY_DEEDS[currentDay - 1]}"
          </p>
          <button
            onClick={toggleDeed}
            className={`w-full py-2 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              currentData.deedDone
                ? 'bg-amber-500 text-white shadow-lg'
                : 'bg-white text-amber-600 border border-amber-200 hover:bg-amber-50'
            }`}
          >
            {currentData.deedDone ? (
              <>Орындалды! <CheckCircle size={16} /></>
            ) : (
              "Орындадым деп белгілеу"
            )}
          </button>
        </div>

        {/* Journal Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
            <PenTool size={20} className="text-emerald-600" />
            Күнделік & Ойлар
          </h3>
          <textarea
            value={currentData.notes}
            onChange={handleNotesChange}
            placeholder="Бүгінгі күн қалай өтті? Не нәрсеге шүкіршілік етесіз?"
            className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-200 text-sm min-h-[100px] resize-none"
          />
        </div>

        {/* Daily Summary */}
        <div className="text-center pb-6">
          <div className="inline-block px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-500 shadow-sm">
            Бүгінгі прогресс: <span className="text-emerald-600 font-bold">{progress}%</span>
          </div>
        </div>

      </div>

      {/* Monthly Overview Modal - NEW */}
      {showOverview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Calendar className="text-emerald-600" />
                Айлық Есеп
              </h2>
              <button onClick={() => setShowOverview(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="grid grid-cols-5 gap-3 mb-6">
              {Object.keys(trackerData).map((day) => {
                const dayP = calculateDailyProgress(trackerData[day]);
                const dayNum = parseInt(day);
                
                let bgColor = "bg-gray-100 text-gray-500";
                if (dayP === 100) bgColor = "bg-emerald-500 text-white";
                else if (dayP >= 75) bgColor = "bg-emerald-400 text-white";
                else if (dayP >= 50) bgColor = "bg-emerald-200 text-emerald-800";
                else if (dayP > 0) bgColor = "bg-emerald-100 text-emerald-700";
                
                return (
                  <button 
                    key={day}
                    onClick={() => {
                      setCurrentDay(dayNum);
                      setShowOverview(false);
                    }}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all hover:scale-105 ${
                      dayNum === currentDay ? 'ring-2 ring-offset-2 ring-emerald-500' : ''
                    } ${bgColor}`}
                  >
                    <span className="text-sm font-bold">{day}</span>
                    <span className="text-[10px]">{dayP}%</span>
                  </button>
                );
              })}
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <h3 className="font-bold text-gray-700 mb-2 text-sm">Статистика:</h3>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Жалпы нәтиже:</span>
                <span className="font-bold text-emerald-600">{totalProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div className="bg-emerald-600 h-2.5 rounded-full" style={{ width: `${totalProgress}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}