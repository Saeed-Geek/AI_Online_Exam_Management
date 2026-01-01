import React from 'react'

const AverageResultsCard = () => {
  return (
    <div className="w-[552px] h-80 p-4 bg-Background-bg-secondary rounded-2xl outline outline-1 outline-offset-[-1px] outline-Border-border-primary inline-flex flex-col justify-start items-start gap-2.5 overflow-hidden">
      <div className="self-stretch h-80 flex flex-col justify-start items-start gap-6">
        
        {/* Header + Legend */}
        <div className="self-stretch h-64 flex flex-col justify-start items-start gap-4">
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-center text-Text-primary text-base font-medium font-['Host_Grotesk'] leading-5">
              Average Results For Test Questions
            </div>

            {/* Legend */}
            <div className="self-stretch inline-flex justify-between items-center">
              
              {/* Easy */}
              <div className="flex justify-start items-center gap-1.5">
                <div className="w-5 h-5 relative overflow-hidden">
                  <div className="w-4 h-4 left-[2px] top-[2px] absolute bg-Primary-600 rounded-[96px] shadow-[inset_0px_2px_2px_0px_rgba(22,38,100,0.32)] border-t border-Primary-700"></div>
                  <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-General-White rounded-[96px] shadow-[0px_2px_2px_0px_rgba(27,28,29,0.12)] shadow-[inset_0px_-2px_3px_0px_rgba(207,209,211,1.00)] border border-General-White"></div>
                </div>
                <div className="text-Text-secondary text-sm font-normal font-['Host_Grotesk'] leading-4">
                  Easy questions
                </div>
              </div>

              {/* Medium */}
              <div className="flex justify-start items-center gap-1.5">
                <div className="w-5 h-5 relative overflow-hidden">
                  <div className="w-4 h-4 left-[2px] top-[2px] absolute bg-Success-600 rounded-[96px] shadow-[inset_0px_2px_2px_0px_rgba(22,38,100,0.32)] border-t border-Success-700"></div>
                  <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-General-White rounded-[96px] shadow-[0px_2px_2px_0px_rgba(27,28,29,0.12)] shadow-[inset_0px_-2px_3px_0px_rgba(207,209,211,1.00)] border border-General-White"></div>
                </div>
                <div className="text-Text-secondary text-sm font-normal font-['Host_Grotesk'] leading-4">
                  Medium questions
                </div>
              </div>

              {/* Difficult */}
              <div className="flex justify-start items-center gap-1.5">
                <div className="w-5 h-5 relative overflow-hidden">
                  <div className="w-4 h-4 left-[2px] top-[2px] absolute bg-Yellow-600 rounded-[96px] shadow-[inset_0px_2px_2px_0px_rgba(22,38,100,0.32)] border-t border-Yellow-700"></div>
                  <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-General-White rounded-[96px] shadow-[0px_2px_2px_0px_rgba(27,28,29,0.12)] shadow-[inset_0px_-2px_3px_0px_rgba(207,209,211,1.00)] border border-General-White"></div>
                </div>
                <div className="text-Text-secondary text-sm font-normal font-['Host_Grotesk'] leading-4">
                  Difficult questions
                </div>
              </div>

              {/* Hard */}
              <div className="flex justify-start items-center gap-1.5">
                <div className="w-5 h-5 relative overflow-hidden">
                  <div className="w-4 h-4 left-[2px] top-[2px] absolute bg-Orange-600 rounded-[96px] shadow-[inset_0px_2px_2px_0px_rgba(22,38,100,0.32)] border-t border-Orange-700"></div>
                  <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-General-White rounded-[96px] shadow-[0px_2px_2px_0px_rgba(27,28,29,0.12)] shadow-[inset_0px_-2px_3px_0px_rgba(207,209,211,1.00)] border border-General-White"></div>
                </div>
                <div className="text-Text-secondary text-sm font-normal font-['Host_Grotesk'] leading-4">
                  Hard
                </div>
              </div>

            </div>
          </div>

          {/* Vertical grid lines */}
          <div className="self-stretch flex flex-col justify-start items-end">
            <div className="inline-flex justify-start items-center gap-11">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="w-px h-44 border border-Border-border-primary"></div>
              ))}
            </div>

            {/* Subject bars */}
            <div className="self-stretch h-56 flex flex-col justify-start items-start gap-8">

              {/* Mathematic */}
              <div className="self-stretch inline-flex justify-start items-center gap-2">
                <div className="w-20 text-Text-secondary text-base font-normal font-['Host_Grotesk'] leading-5">
                  Mathematic
                </div>
                <div className="w-96 h-4 bg-Background-bg-primary rounded-lg relative overflow-hidden">
                  <div className="absolute top-0 left-0 inline-flex gap-1">
                    <div className="w-20 h-4 bg-Primary-600 rounded-lg"></div>
                    <div className="w-20 h-4 bg-Success-600 rounded-lg"></div>
                    <div className="w-9 h-4 bg-Yellow-600 rounded-lg"></div>
                    <div className="w-32 h-4 bg-Orange-500 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pass Mark */}
        <div className="self-stretch inline-flex justify-between items-center">
          <div className="text-Text-secondary text-base font-medium font-['Host_Grotesk'] leading-5">
            Pass Mark :
          </div>
          <div className="flex items-center gap-6">
            {[10,20,30,40,50,60,70,80,90,100].map((n, i) => (
              <div
                key={i}
                className={`text-Text-secondary text-sm font-normal font-['Host_Grotesk'] leading-4 ${
                  n >= 80 ? 'opacity-80' : ''
                }`}
              >
                {n}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>

  )
}

export default AverageResultsCard
