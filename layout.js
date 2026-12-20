async function loadComponents(elementId, filePath) {
    const container = document.getElementById(elementId)
    if (!container) return

    try {
        const response = await fetch(filePath)
        if (!response.ok) {
            console.error(`Failed to load ${filePath}`)
        }
        container.innerHTML = await response.text()
    } catch (e) {
        console.warn(e)
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await Promise.all([
        loadComponents('navbar-placeholder', '/components/navbar.html'),
        loadComponents('footer-placeholder', '/components/footer.html')
    ])
})