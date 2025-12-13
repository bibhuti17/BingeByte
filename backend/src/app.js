// create server
import app from express

const app = express()

app.use(express.json)


app.get('/', (req, res) => {
    res.send("This is homepage.")
})

export default app