function Card({name , position="Product Manager", mess="Message me"}){

    return (
        <>
        <div className=" dark:bg-gray-800 flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4 ...  p-4 rounded-xl  mt-5 mr-10 ml-10 w-fit">
            <img className="mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0" src="https://th.bing.com/th/id/OIG1.i1stMBIqZEB2jUpIf4dJKYb2GQ4X2s9k?w=256&h=256&c=8&rs=1&qlt=90&p=0&r=0&o=7&pid=ImgGn" alt="" />
            <div className="space-y-2 text-center sm:text-left">
                <div className="space-y-0.5">
                    <p className="text-lg font-semibold text-black">{name}</p>
                    <p className="font-medium text-gray-500">{position}</p>
                </div>
                <button className="border-purple-200 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 ...">
                    {mess}
                </button>
            </div>
        </div>
        </>
    )
}

export default Card;