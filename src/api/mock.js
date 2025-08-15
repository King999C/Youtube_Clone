import videosJson from '../data/videos.json'

export async function youtubeAllvideos(){
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: videosJson.videos })
    }, 300)
  })
}

export async function findBycategory({ category }){
  return new Promise((resolve) => {
    setTimeout(() => {
      if(!category || category === 'all') {
        resolve({ data: videosJson.videos })
      } else {
        resolve({ data: videosJson.videos.filter(v => v.category === category) })
      }
    }, 200)
  })
}

export async function findBySearch({ search }){
  const q = (search || '').toLowerCase()
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = videosJson.videos.filter(v =>
        v.title.toLowerCase().includes(q) ||
        v.channel.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      )
      resolve(filtered)
    }, 200)
  })
}

export async function handleAuth(){
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: false, userId: null })
    }, 150)
  })
}

export async function signinAccount({ username, email, password }){
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if(username && email && password){
        resolve({ message: 'Signed in (mock)', token: 'mock-token', success: true })
      } else {
        reject({ response: { data: { message: 'Invalid inputs' } } })
      }
    }, 300)
  })
}
