//defining own rendering function
const customRender = function (reactElement, mainContainer){
    /*
    const element = document.createElement(reactElement.type)
    element.innerHTML = reactElement.children;
    element.setAttribute('href', reactElement.props.href)
    element.setAttribute('target', reactElement.props.target)
    mainContainer.appendChild(element);
    */
    
    const element = document.createElement(reactElement.type)
    element.innerHTML = "Click to Github"
    for(prop in reactElement.props){
        if(prop === 'children' ) continue

        element.setAttribute(prop,reactElement.props[prop])
    }
    mainContainer.appendChild(element);
    
}

// defining own react element 
const reactElement = {
    type : 'a',
    props :{
        href : "https://github.com/darshanbagade",
        target : "_blank"
    },
    children : "Visit My Github"
}

//accessing the root from index.html
const mainContainer = document.getElementById('root');

//calling own rendering function
customRender(reactElement, mainContainer)