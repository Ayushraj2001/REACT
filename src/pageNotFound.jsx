import { Link } from "react-router";

function PageNotFound() {
return (
    <div>
    <h1>Page Not Found</h1>
    <Link to="/">Go to Home</Link>
    <img  style={{ width: '300px', height: 'auto' }} src="https://media.giphy.com/media/14uQ3cOFteDaU/giphy.gif" alt="404 not found" />
    </div>
);
}

export default PageNotFound;