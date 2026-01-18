

'use client'

export default function LoadingScreen() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-8">

                    <div className="absolute inset-0 border-2 border-blue-200 rounded-full animate-pulse"></div>


                    <div className="absolute inset-2 border-2 border-blue-300 rounded-full animate-spin" style={{ animationDuration: '3s' }}></div>
                    <div className="absolute inset-4 border-2 border-blue-400 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }}></div>


                    <div className="absolute inset-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.5 3.5 oredir:5.7 0 3.5 0 22 0 22 5.128 5.128 0 0 0 12 17.528z" />
                        </svg>
                    </div>


                    <div className="absolute inset-0 animate-spin" style={{ animationDuration: '4s' }}>
                        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
                        <div className="absolute top-1/2 -left-1 transform -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
                    </div>
                </div>

                <div className="text-2xl font-medium text-gray-800 tracking-wide min-h-[2rem] flex items-center justify-center">
                    <span className="">I'm preparing the questions</span>
                    <div className="ml-1 flex justify-center space-x-1 mt-4">
                        {[...Array(3)].map((_, i) => (
                            <div
                                key={i}
                                className="w-1 h-1 bg-black rounded-full animate-bounce"
                                style={{
                                    animationDelay: `${i * 0.3}s`,
                                    animationDuration: '1.2s'
                                }}
                            />
                        ))}
                    </div>
                </div>


            </div>
        </div>
    )
}