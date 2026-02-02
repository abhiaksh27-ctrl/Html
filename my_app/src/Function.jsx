function App() {
    const userName = "AkshAbhi";

    return < Dashboard userName = {userName} />;
}

function Dashboard({userName}) {

    return <User userName = {userName} />;
}

function User({userName}) {

    return <Profile userName = {userName} />;
}

function Profile({userName}){

    return<h2>Welcome , {userName}</h2>;
}