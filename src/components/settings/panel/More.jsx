
const More = () => {

    return (
    <div className="max-w-full py-6 p-4 h-full relative">

        <div className="mb-4">
            <div className="flex justify-center">
                <p className="text-text text-xl font-light">Report a Bug</p>
            </div>
            <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                <p>Check Github issues</p>                                                        
                <a href="https://github.com/kostya-creator/Relayt/issues" className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8">Open</a> 
            </div>
        </div>                                        

        <div className="mt-4">
            <div className="flex justify-center">
                <p className="text-text text-xl font-light">Donate</p>
            </div>
            <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                <p>Help with project development</p>                                                        
                <a href="https://donatty.com/Relayt" className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8">Open</a> 
            </div>
        </div>

        <div className="mt-4">
            <div className="flex justify-center">
                <p className="text-text text-xl font-light">Github</p>
            </div>
            <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                <p>Check Github page</p>                                                        
                <a href="https://github.com/kostya-creator/Relayt/" className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8">Open</a> 
            </div>
        </div>

        <div className="flex justify-center absolute bottom-4 left-4 right-4 mb-1">
            <p className="text-text">Relayt 0.0.8 / MIT License / Made with ❤️ by @kostya_creator</p>
        </div>

    </div> 
    )
}

export default More
