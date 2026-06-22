

const DymamicBlogPage = async({params}) => {
    const {blogId} = await params
    return (
        <div>
            <h1>DymamicBlogPage blogid : {blogId}</h1>
        </div>
    );
};

export default DymamicBlogPage;