# Dataset Directory

This directory should contain the rental data CSV file for ML predictions.

## Required File

Place the dataset from Google Drive here:
- **Filename**: `rental_data.csv`
- **Source**: https://drive.google.com/file/d/17zwQBXYvawGyM48jyVRSCrlXRubQ3Oa3/view?usp=drive_link

## Expected Format

The CSV file should contain columns such as:
- `purchasePrice` or `price`: Property purchase price
- `monthlyRent` or `rent`: Monthly rental income
- `yield` or `return`: Historical yield percentage
- Additional features that may improve predictions

## Fallback Behavior

If the dataset is not present, the application will use mock data for ML predictions. The system will continue to work with static calculations.

## Adding the Dataset

1. Download the CSV from the provided Google Drive link
2. Save it as `rental_data.csv` in this directory
3. Restart the application
4. The ML model will automatically train on the new data

