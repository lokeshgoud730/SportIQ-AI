import React, { useEffect, useState } from 'react'

export default function SportIQAI() {
    const [sport, setSport] = useState('')
    const [age, setAge] = useState('')
    const [skill, setSkill] = useState('')
    const [saved, setSaved] = useState([])

    useEffect(() => {
        try {
            const raw = localStorage.getItem('sportiq_recommendations')
            if (raw) setSaved(JSON.parse(raw))
        } catch (e) {
            console.error('Failed to read saved recommendations', e)
        }
    }, [])

    function getRecommendationsFor(sportName, skillLevel) {
        const map = {
            Cricket: [
                { title: 'Kashmir Willow Bat', desc: 'Perfect beginner cricket bat for practice sessions.' },
                { title: 'Batting Gloves', desc: 'Comfortable grip and hand protection.' },
            ],
            Football: [
                { title: 'Size 5 Football', desc: 'Durable ball for matches and practice.' },
                { title: 'Shin Guards', desc: 'Essential lower leg protection.' },
            ],
            Badminton: [
                { title: 'Lightweight Racket', desc: 'Good balance of control and power.' },
                { title: 'Grip Tape', desc: 'Improve hold and reduce slippage.' },
            ],
            Basketball: [
                { title: 'Indoor Basketball', desc: 'High rebound for indoor courts.' },
                { title: 'Ankle Support', desc: 'Prevent rolling and injuries.' },
            ],
            Tennis: [
                { title: 'Tennis Racket', desc: 'Modern graphite racket for control.' },
                { title: 'Tennis Balls (Pack)', desc: 'Pack of 3 for practice.' },
            ],
        }

        return map[sportName] || []
    }

    function handleSubmit(e) {
        e.preventDefault()
        const recs = getRecommendationsFor(sport, skill)
        const entry = { id: Date.now(), sport, age, skill, recommendations: recs }
        const next = [entry, ...saved]
        setSaved(next)
        try {
            localStorage.setItem('sportiq_recommendations', JSON.stringify(next))
        } catch (err) {
            console.error('Failed to save recommendation', err)
        }
        setAge('')
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-5xl font-bold mb-4 text-green-400">SportIQ AI</h1>
                    <p className="text-slate-300 text-lg">AI Sports Equipment Recommendation Assistant</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800">
                        <h2 className="text-2xl font-semibold mb-6">Get Recommendations</h2>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div>
                                <label className="block mb-2">Select Sport</label>
                                <select className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700" value={sport} onChange={(e) => setSport(e.target.value)}>
                                    <option>Cricket</option>
                                    <option>Football</option>
                                    <option>Badminton</option>
                                    <option>Basketball</option>
                                    <option>Tennis</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2">Age</label>
                                <input type="number" placeholder="Enter age" className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700" value={age} onChange={(e) => setAge(e.target.value)} />
                            </div>

                            <div>
                                <label className="block mb-2">Skill Level</label>
                                <select className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700" value={skill} onChange={(e) => setSkill(e.target.value)}>
                                    <option>Beginner</option>
                                    <option>Intermediate</option>
                                    <option>Professional</option>
                                </select>
                            </div>

                            <button type="submit" className="w-full bg-green-500 hover:bg-green-600 transition-all p-3 rounded-xl font-semibold text-lg">Generate Recommendation</button>
                        </form>
                    </div>

                    <div className="bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800">
                        <h2 className="text-2xl font-semibold mb-6">Recommended Equipment</h2>

                        <div className="space-y-4">
                            {saved.length === 0 && (
                                <div className="bg-slate-800 p-4 rounded-xl">
                                    <h3 className="text-xl font-semibold text-green-400">No recommendations yet</h3>
                                    <p className="text-slate-300 mt-2">Use the form to generate and save recommendations.</p>
                                </div>
                            )}

                            {saved.map((entry) => (
                                <div key={entry.id} className="bg-slate-800 p-4 rounded-xl">
                                    <h3 className="text-lg font-semibold text-green-400">{entry.sport} — {entry.skill} ({entry.age || 'N/A'})</h3>
                                    <div className="text-slate-300 mt-2">
                                        {entry.recommendations.map((r, i) => (
                                            <div key={i} className="mt-3">
                                                <div className="font-semibold">{r.title}</div>
                                                <div className="text-sm">{r.desc}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
