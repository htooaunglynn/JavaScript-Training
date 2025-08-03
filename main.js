const getPost = document.createElement('button');
document.body.appendChild(getPost);
getPost.textContent = 'Get Posts'
getPost.style.padding = "10px 20px";
getPost.style.borderRadius = '10px';
getPost.style.backgroundColor = 'green';
getPost.style.color = 'black';
getPost.style.cursor = 'pointer';

const section = document.createElement('section');

getPost.addEventListener('click', function () {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(posts => {
            posts.forEach(post => {
                const h3 = document.createElement('h3');
                const p = document.createElement('p');
                const div = document.createElement('div');

                h3.textContent = post.title;
                p.textContent = post.body;

                document.body.appendChild(section);

                section.appendChild(div);
                div.appendChild(h3)
                div.appendChild(p);

                section.style.width = '100%';
                section.style.marginTop = '20px';
                section.style.display = 'flex';
                section.style.flexDirection = 'row';
                section.style.flexWrap = 'wrap';
                section.style.gap = '30px 0';
                section.style.justifyContent = 'space-between';

                div.style.border = '1px solid black';
                div.style.padding = '4px 8px';
                div.style.borderRadius = '10px';
                div.style.flex = '0 0 20%';
            });
        })
})

const cleanSection = document.createElement('button');
document.body.appendChild(cleanSection);
cleanSection.textContent = 'Clean'
cleanSection.style.padding = "10px 20px";
cleanSection.style.borderRadius = '10px';
cleanSection.style.backgroundColor = 'red';
cleanSection.style.color = 'black';
cleanSection.style.cursor = 'pointer';
cleanSection.style.marginLeft = '10px';

cleanSection.addEventListener('click', function () {
    window.location.reload();
})


const getFakeStore = document.createElement('button');
document.body.appendChild(getFakeStore);
getFakeStore.textContent = 'Get Products'
getFakeStore.style.padding = "10px 20px";
getFakeStore.style.borderRadius = '10px';
getFakeStore.style.backgroundColor = 'green';
getFakeStore.style.color = 'black';
getFakeStore.style.cursor = 'pointer';
getFakeStore.style.marginLeft = '10px';

getFakeStore.addEventListener('click', function () {
    console.log('clicked');

    fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {
            data.forEach(product => {
                const h5 = document.createElement('h5');
                const div = document.createElement('div');
                const image = document.createElement('img')
                document.body.appendChild(section);

                h5.textContent = product.title;
                image.setAttribute('src', product.image)

                section.appendChild(div);
                div.appendChild(h5);
                div.appendChild(image)

                section.style.width = '100%';
                section.style.marginTop = '20px';
                section.style.display = 'flex';
                section.style.flexDirection = 'row';
                section.style.flexWrap = 'wrap';
                section.style.gap = '30px 0';
                section.style.justifyContent = 'space-between';

                div.style.border = '1px solid black';
                div.style.padding = '4px 8px';
                div.style.borderRadius = '10px';
                div.style.flex = '0 0 20%';

                image.style.width = '50px'
            });
        });
})
