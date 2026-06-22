

const CatchAllRoutes = async({params}) => {
    console.log(await params)
    return (
        <div>
            <h1>CatchAllRoutes</h1>
        </div>
    );
};

export default CatchAllRoutes;