import { useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AiMatch() {
  const score = 0.72;
  const data = {
    labels: ['Match', 'Gap'],
    datasets: [
      {
        data: [Math.round(score * 100), Math.round((1 - score) * 100)],
        backgroundColor: ['#2799ff', '#e2e8f0'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="max-w-md mx-auto glass p-6 rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4">Compatibility</h2>
      <Doughnut data={data} />
      <div className="text-center mt-4 text-xl">{Math.round(score * 100)}% match</div>
    </div>
  );
}
