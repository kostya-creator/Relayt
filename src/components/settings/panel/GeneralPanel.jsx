
const GeneralPanel = () => {

    return (
        <div className="max-w-full p-4 py-6">


            <div className="mb-4">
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
                            <button className="text-text flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">edit_document</span></button>
                            <button className="text-text flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">visibility</span></button>  
                            <button className="text-text flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">delete</span></button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-4">
                <div className="flex justify-center">
                    <h2 className="text-text text-xl font-light">AI</h2> 
                </div>

                <div className="text-text flex justify-between items-center border-x border-t border-border rounded-t-2xl h-12 pl-2 pr-1">                                         
                    <p className="">Choose your api provider</p>                                                        
                    <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>Select</button>
                </div>
                
                <div className="text-text max-h-full max-w-full items-center flex-1 justify-start">
                    <div className="border border-border flex items-center w-full px-3 h-12">
                        <input type="text" className="h-10 w-full" placeholder="Past your api here..."/>
                    </div>
                </div>

                <div className="text-text max-h-full max-w-full items-center flex-1 justify-start">             
                    <div className="border-x border-b border-border flex items-center w-full px-3 h-12 rounded-b-2xl">
                        <input type="text" className="h-10 w-full" placeholder="Past link to your model..."/>
                    </div>
                </div>
            </div>

            <div className="mt-4">
                <div className="flex justify-center">
                    <h3 className="text-text font-light text-xl">Web Search</h3>
                </div>
            
                <div className="max-h-full max-w-full items-center flex-1 justify-start">
                    
                    <div className="text-text flex justify-between items-center border-x border-t border-border rounded-t-2xl h-12 pl-2 pr-1">                                                                                       
                        <p className="">Choose your web search provider</p>                          
                        <button className="text-text flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>Select</button>
                    </div>

                    <div className="text-text border border-border rounded-b-2xl w-full px-3 h-12 flex items-center">
                        <input type="text" className="h-10 w-full" placeholder="Past your api here..."/>
                    </div>

                    
                </div>
            </div>

            <div className="mt-4">
                <div className="flex justify-center">
                    <h3 className="text-text font-light text-xl">Memory</h3>
                </div>

                <div className="text-text flex justify-between items-start border border-border rounded-2xl h-36 px-3">                                         
                    <input type="text" className="h-10 w-full" placeholder="Add memory for your assistant..."/>
                </div>
            </div>

            <div className="mt-4">
                <div className="flex justify-center mt-4">
                    <h3 className="text-text font-light text-xl">Other</h3>
                </div>
            
                <div className="max-h-full max-w-full items-center flex-1 justify-start">
                    <div className="text-text border-x border-t border-border rounded-t-2xl w-full px-3 h-12 flex items-center">
                        <input type="text" className="h-10 w-full" placeholder="Give instruction for your ai assistant..."/>
                    </div>

                    <div className="text-text flex justify-between items-center border border-border rounded-b-2xl h-12 pl-2 pr-1">                                                                                       
                        <p className="">Choose language what you like more</p>                          
                        <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>English</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GeneralPanel
