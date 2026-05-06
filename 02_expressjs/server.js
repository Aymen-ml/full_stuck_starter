import express from 'express';

const app = express()
const port = 3000
const router = express.Router()
app.use(express.json())
app.use((req, res, next) =>{
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
})
let cars = [
    { id: 1, make: 'Toyota', model: 'Camry', year: 2020, price:28000 },
    { id: 2, make: 'Honda', model: 'Civic', year: 2019, price:22000 },
    { id: 3, make: 'Ford', model: 'Mustang', year: 2021, price:35000 },
]

router.get('/', (req, res) =>{
    res.send('hello from Cars server')
});

router.get('/cars', (req, res) =>{
    res.json(cars)
});

router.post('/cars', (req, res) =>{
    const { make, model, year, price } = req.body
    if (!make || !model || !year || ! price){
        return res.status(404).json({error: 'Missing field s'})
    }
    const newCar = {
        id: cars.length + 1,
        make,
        model,
        year: Number(year),
        price: Number(price)
    };
    cars.push(newCar)
    res.status(201).json(cars)
});

router.put('/cars/:id', (req, res) =>{
    const id = Number(req.params.id); 
    const index = cars.findIndex(c => c.id === id)
    if (index === -1){
        return res.status(404).json({error:"nCar not found"})
    }
    const {make, model, year, price} = req.body;
    if (make) cars[index].make = make;
    if (model) cars[index].model = model;
    if (year) cars[index].year = year;
    if (price) cars[index].price = price;
    res.json(cars[index]);
});

router.delete('/cars/:id', (req, res) =>{
    const id = Number(req.params.id); 
    const index = cars.findIndex(c => c.id === id)
    if (index === -1){
        return res.status(404).json({error:"nCar not found"})
    }
    const deleted = cars.splice(index, 1)[0];
    res.json({message: "Car deleted", car: deleted})
});

router.get('/cars/:id', (req, res) =>{
    const id = Number(req.params.id); 
    const car = cars.find((car) => car.id === id);
    if (!car) return res.status(404).send('Car not found');
    res.json(car);
});

app.use('/api', router)
app.listen(port, () => console.log(`Server running on port http://localhost:${port}/api`))
