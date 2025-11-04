import { useState } from 'react';

function UserInfoForm() {
  const [name, setName] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [hasDiabetes, setHasDiabetes] = useState(false);
  const [diabetesType, setDiabetesType] = useState('');
  const [onsetYear, setOnsetYear] = useState('');
  const [onsetMonth, setOnsetMonth] = useState('');
  const [familyHistory, setFamilyHistory] = useState(false);
  const [takingMedication, setTakingMedication] = useState(false);
  const [medicationInput, setMedicationInput] = useState('');
  const [medications, setMedications] = useState([]);
  const [result, setResult] = useState(null);

  const addMedication = () => {
    if (medicationInput.trim()) {
      setMedications([...medications, medicationInput.trim()]);
      setMedicationInput('');
    }
  };

  const removeMedication = (index) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentYear = new Date().getFullYear();
    const age = currentYear - parseInt(birthYear);

    const userData = {
      user_id: 1,
      name,
      age,
      height: parseInt(height),
      weight: parseInt(weight),
      has_diabetes: hasDiabetes,
      family_history: familyHistory,
      taking_medication: takingMedication,
    };

    if (hasDiabetes) {
      userData.diabetes_type = diabetesType;
      if (onsetYear && onsetMonth) {
        userData.diabetes_onset_date = `${onsetYear}-${String(onsetMonth).padStart(2, '0')}-01`;
      }
    }

    if (takingMedication && medications.length > 0) {
      userData.medication_names = medications;
    }

    setResult(JSON.stringify(userData, null, 2));
    console.log('사용자 데이터:', userData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" style={{ width: '375px', height: '812px', margin: '0 auto', overflowY: 'auto' }}>
      <div className="p-5">
        <div className="text-center text-white mb-5 py-5">
          <h1 className="text-2xl font-bold mb-2">📋 사용자 정보 입력</h1>
          <p className="text-sm opacity-90">기본 정보를 입력해주세요</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* 기본 정보 */}
          <div className="bg-white rounded-2xl p-5 mb-4 shadow-lg">
            <h2 className="text-lg font-bold text-gray-800 mb-4 pb-3 border-b-2">기본 정보</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                이름 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="홍길동"
                className="w-full px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                출생년도 <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={birthYear}
                onChange={(e) => setBirthYear(e.target.value)}
                required
                placeholder="1990"
                min="1900"
                max="2025"
                className="w-full px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                키 (cm) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
                placeholder="170"
                min="100"
                max="250"
                className="w-full px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                체중 (kg) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                placeholder="65"
                min="30"
                max="200"
                className="w-full px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* 당뇨병 정보 */}
          <div className="bg-white rounded-2xl p-5 mb-4 shadow-lg">
            <h2 className="text-lg font-bold text-gray-800 mb-4 pb-3 border-b-2">당뇨병 정보</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                당뇨병 유무 <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-4">
                <label className={`flex-1 flex items-center justify-center px-5 py-3 border-2 rounded-lg cursor-pointer transition-all ${hasDiabetes ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    checked={hasDiabetes}
                    onChange={() => setHasDiabetes(true)}
                    className="mr-2"
                  />
                  <span>예</span>
                </label>
                <label className={`flex-1 flex items-center justify-center px-5 py-3 border-2 rounded-lg cursor-pointer transition-all ${!hasDiabetes ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    checked={!hasDiabetes}
                    onChange={() => setHasDiabetes(false)}
                    className="mr-2"
                  />
                  <span>아니오</span>
                </label>
              </div>
            </div>

            {hasDiabetes && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">당뇨 유형</label>
                  <select
                    value={diabetesType}
                    onChange={(e) => setDiabetesType(e.target.value)}
                    className="w-full px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                  >
                    <option value="">선택해주세요</option>
                    <option value="1형">1형</option>
                    <option value="2형">2형</option>
                    <option value="임신성">임신성</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">진단 연도/월</label>
                  <div className="grid grid-cols-[1fr_auto_1fr_auto] gap-2 items-center">
                    <input
                      type="number"
                      value={onsetYear}
                      onChange={(e) => setOnsetYear(e.target.value)}
                      placeholder="2025"
                      min="1900"
                      max="2025"
                      className="px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                    />
                    <span className="text-sm text-gray-600">년</span>
                    <input
                      type="number"
                      value={onsetMonth}
                      onChange={(e) => setOnsetMonth(e.target.value)}
                      placeholder="1"
                      min="1"
                      max="12"
                      className="px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                    />
                    <span className="text-sm text-gray-600">월</span>
                  </div>
                </div>
              </>
            )}

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">가족력 유무</label>
              <div className="flex gap-4">
                <label className={`flex-1 flex items-center justify-center px-5 py-3 border-2 rounded-lg cursor-pointer transition-all ${familyHistory ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    checked={familyHistory}
                    onChange={() => setFamilyHistory(true)}
                    className="mr-2"
                  />
                  <span>예</span>
                </label>
                <label className={`flex-1 flex items-center justify-center px-5 py-3 border-2 rounded-lg cursor-pointer transition-all ${!familyHistory ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    checked={!familyHistory}
                    onChange={() => setFamilyHistory(false)}
                    className="mr-2"
                  />
                  <span>아니오</span>
                </label>
              </div>
            </div>
          </div>

          {/* 약 복용 정보 */}
          <div className="bg-white rounded-2xl p-5 mb-4 shadow-lg">
            <h2 className="text-lg font-bold text-gray-800 mb-4 pb-3 border-b-2">약 복용 정보</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">약 복용 유무</label>
              <div className="flex gap-4">
                <label className={`flex-1 flex items-center justify-center px-5 py-3 border-2 rounded-lg cursor-pointer transition-all ${takingMedication ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    checked={takingMedication}
                    onChange={() => setTakingMedication(true)}
                    className="mr-2"
                  />
                  <span>예</span>
                </label>
                <label className={`flex-1 flex items-center justify-center px-5 py-3 border-2 rounded-lg cursor-pointer transition-all ${!takingMedication ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    checked={!takingMedication}
                    onChange={() => setTakingMedication(false)}
                    className="mr-2"
                  />
                  <span>아니오</span>
                </label>
              </div>
            </div>

            {takingMedication && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">복용 중인 약</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={medicationInput}
                      onChange={(e) => setMedicationInput(e.target.value)}
                      placeholder="약 이름 입력"
                      className="flex-1 px-3 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={addMedication}
                      className="px-4 py-3 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition-colors whitespace-nowrap"
                    >
                      + 추가
                    </button>
                  </div>
                </div>

                {medications.length > 0 && (
                  <div className="space-y-2">
                    {medications.map((med, index) => (
                      <div key={index} className="flex justify-between items-center px-4 py-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">{med}</span>
                        <button
                          type="button"
                          onClick={() => removeMedication(index)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-600 transition-colors"
                        >
                          삭제
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            제출하기
          </button>
        </form>

        {result && (
          <div className="bg-white rounded-2xl p-5 mt-5 shadow-lg">
            <pre className="text-xs font-mono whitespace-pre-wrap overflow-x-auto">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserInfoForm;
