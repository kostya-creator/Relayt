
const General = () => {

    return (
        <div className="max-w-full p-4 py-6">

            <div className="mb-4">
                <div className="flex justify-center">
                    <p className="text-text text-xl font-light">Provider</p>
                </div>
                <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                    <p className="">Choose your api provider</p>                                                        
                    <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>Select</button>
                </div>
            </div>
            <div className="max-h-full max-w-full items-center flex-1 justify-start">
                <div className="flex justify-center items-center">
                    <p className="text-text text-xl font-light">Api</p>
                </div>
                <div className="border border-border rounded-2xl w-full px-3 h-20">
                    <input type="text" className="h-10 w-full" placeholder="Past your api here..."/>
                </div>
            </div>

            <div className="mt-4 max-h-full max-w-full items-center flex-1 justify-start">
                <div className="flex justify-center items-center">
                    <p className="text-text text-xl font-light">Model</p>
                </div>
                <div className="border border-border rounded-2xl w-full px-3 h-20">
                    <input type="text" className="h-10 w-full" placeholder="Past link to your model..."/>
                </div>
            </div>


            <div className="mt-4">
                <div className="flex justify-center">
                    <p className="text-text text-xl font-light">Speed Dial</p>
                </div>

                <div className="border border-border rounded-2xl p-2 px-3">
                    <div className="grid grid-cols-4 text-text gap-2">
                        <div className="col-span-4 grid grid-cols-4 gap-3 pb-2 border-b border-border">
                            <div className="flex justify-center items-center">
                                <p className="">Model name</p>
                            </div>
                            <div className="flex justify-center items-center">
                                <p className="">Link to model</p>
                            </div>
                            <div className="flex justify-center items-center">
                                <p className="">Cost in / out</p>
                            </div>
                            <div className="flex justify-center items-center">
                                <p className="">Tools</p>
                            </div>
                        </div>

                        <div className="flex justify-center items-center text-center">
                            <p className="">Gemeni 3.8 flash</p>
                        </div>
                        <div className="flex justify-center items-center">
                            <p className="">google/gemini-3.8-flash</p>
                        </div>
                        <div className="flex justify-center items-center">
                            <p className="">$0.75 / $3.75</p>
                        </div>
                        <div className="flex items-center justify-center">                                                 
                            <button className="flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">edit_document</span></button>
                            <button className="flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">visibility</span></button>  
                            <button className="flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">delete</span></button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-4">
                <div className="max-h-full max-w-full items-center flex-1 justify-start">
                    <div className="flex justify-center items-center">
                        <p className="text-text text-xl font-light">Custom Instruction</p>
                    </div>
                    <div className="border border-border rounded-2xl w-full px-3 h-20">
                        <input type="text" className="h-10 w-full" placeholder="Give instruction for your ai assistant..."/>
                    </div>
                </div>
            </div>

            <div className="mt-4">
                <div className="flex justify-center">
                    <p className="text-text text-xl font-light">Language</p>
                </div>
                <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                                                                       
                    <p className="">Choose language what you like more</p>                          
                    <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>English</button>
                </div>
            </div>                                    
        </div>
    )
}

export default General
