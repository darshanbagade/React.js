function customRender( reactElement , mainContainer){
    /*
    const domElement = document.createElement(reactElement.type);
    domElement.innerHTML = reactElement.childern
    domElement.setAttribute('href',reactElement.props.href)
    domElement.setAttribute('target' ,reactElement.props.target )

    mainContainer.appendChild(domElement)
    */



    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = "Click to Google"

    for(prop in reactElement.props){
        if(prop === 'children' ) continue

        domElement.setAttribute(prop,reactElement.props[prop])
    }

    mainContainer.appendChild(domElement)
}

const reactElement = {
    type : 'a',
    props : {
        href : 'https://google.com',
        target : '_blank'
    },
    childern : "Click to google"
}

const mainContainer = document.getElementById('root');

customRender(reactElement , mainContainer)

